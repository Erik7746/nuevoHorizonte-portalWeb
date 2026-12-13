import { Router } from "express";
import { authenticate, roles } from "./auth.js";
import { db } from "./db.js";
import { groupSchedules } from "./scheduling.js";
import { fail, field } from "./validation.js";

export const attendance = Router();

const dayMs = 86400000;
const limaOffset = 5 * 3600000;
const statuses = new Set(["PRESENTE", "TARDANZA", "AUSENTE", "JUSTIFICADA"]);
const groupDetails = {
  name: true,
  cycle: { select: { name: true } },
  campus: { select: { name: true, active: true } },
};
const groupDetailsInclude = { cycle: groupDetails.cycle, campus: groupDetails.campus };
const scheduleDetails = {
  id: true, teacherId: true, days: true, fromMin: true, untilMin: true,
  course: { select: { name: true } },
  room: { select: { name: true } },
};
const studentName = { select: { name: true, surname: true } };

function todayInLima() {
  return dayKey(new Date(Date.now() - limaOffset));
}

function dayKey(date) {
  return date.toISOString().slice(0, 10);
}

function classDate(value) {
  if (typeof value !== "string" || !/^[1-9]\d{3}-\d{2}-\d{2}$/.test(value))
    fail(422, "Selecciona una fecha válida.");
  const date = new Date(value + "T00:00:00.000Z");
  if (!Number.isFinite(+date) || dayKey(date) !== value)
    fail(422, "Selecciona una fecha válida.");
  return date;
}

function slotKey({ groupId, classDate: date, fromMin }) {
  return { groupId, classDate: date, fromMin };
}

function slotId({ groupId, fromMin }) {
  return groupId + "/" + fromMin;
}

function startOf(date, minutes) {
  return +date + limaOffset + minutes * 60000;
}

function teachingGroups(teacherId) {
  return { OR: [
    { schedules: { some: { teacherId } } },
    { teacherId, schedules: { none: {} } },
  ] };
}

function scheduledSessions(group, date, teacherId) {
  return groupSchedules(group)
    .filter((block) => block.teacherId === teacherId && block.days.includes(date.getUTCDay()) &&
      (!group.scheduleChangedAt || +group.scheduleChangedAt <= startOf(date, block.fromMin)))
    .map((block) => ({
      groupId: group.id,
      classDate: date,
      fromMin: block.fromMin,
      untilMin: block.untilMin,
      courseName: block.course?.name ?? "Clase del grupo",
      roomName: block.room?.name ?? group.room,
      group,
    }));
}

function sessionView(session, now) {
  const start = startOf(session.classDate, session.fromMin);
  const end = startOf(session.classDate, session.untilMin);
  return {
    groupId: session.groupId,
    date: dayKey(session.classDate),
    fromMin: session.fromMin,
    untilMin: session.untilMin,
    course: session.courseName,
    room: session.roomName,
    group: session.group.name,
    cycle: session.group.cycle.name,
    campus: session.group.campus.name,
    version: session.version ?? 0,
    upcoming: now < start,
    canEdit: session.group.campus.active && now >= start && now <= end + dayMs,
  };
}

function slotParams({ date, groupId, fromMin }) {
  const group = Number(groupId);
  const start = Number(fromMin);
  if (!/^\d+$/.test(groupId) || !Number.isInteger(group) || group < 1 || group > 2147483647 ||
      !/^\d+$/.test(fromMin) || !Number.isInteger(start) || start < 0 || start > 1439)
    fail(422, "Selecciona una clase válida.");
  return { groupId: group, classDate: classDate(date), fromMin: start };
}

async function findSession(client, slot, teacherId) {
  const saved = await client.attendanceSession.findUnique({
    where: { groupId_classDate_fromMin: slot },
    include: { group: { select: groupDetails } },
  });
  if (saved) {
    if (saved.teacherId !== teacherId) fail(404, "Clase no encontrada.");
    return saved;
  }
  const group = await client.studyGroup.findFirst({
    where: {
      id: slot.groupId,
      campus: { active: true },
      cycle: { published: true, start: { lte: slot.classDate }, end: { gte: slot.classDate } },
      ...teachingGroups(teacherId),
    },
    include: {
      ...groupDetailsInclude,
      schedules: { select: scheduleDetails },
    },
  });
  const session = group && scheduledSessions(group, slot.classDate, teacherId)
    .find(({ fromMin }) => fromMin === slot.fromMin);
  if (!session) fail(404, "Clase no encontrada.");
  return session;
}

async function roster(client, session) {
  if (session.id) {
    const marks = await client.attendanceMark.findMany({
      where: { sessionId: session.id },
      orderBy: [{ enrollment: { user: { surname: "asc" } } }, { enrollment: { user: { name: "asc" } } }, { enrollmentId: "asc" }],
      select: { enrollmentId: true, status: true, note: true, enrollment: { select: { user: studentName } } },
    });
    return marks.map(({ enrollment, ...mark }) => ({ ...mark, ...enrollment.user }));
  }
  const start = new Date(startOf(session.classDate, session.fromMin));
  const students = await client.enrollment.findMany({
    where: { groupId: session.groupId, state: "CONFIRMADA", createdAt: { lte: start } },
    orderBy: [{ user: { surname: "asc" } }, { user: { name: "asc" } }, { id: "asc" }],
    select: {
      id: true,
      user: studentName,
      payment: { select: { cashDecisions: {
        where: { decision: "APROBADO" },
        orderBy: { createdAt: "asc" },
        take: 1,
        select: { createdAt: true },
      } } },
    },
  });
  return students
    .filter(({ payment }) => !payment?.cashDecisions.length || payment.cashDecisions[0].createdAt <= start)
    .map(({ id, user }) => ({ enrollmentId: id, ...user, status: null, note: null }));
}

attendance.use("/docente/asistencia", authenticate, roles("DOCENTE"));
attendance.get("/docente/asistencia", async (req, res) => {
  const date = classDate(req.query.fecha ?? todayInLima());
  const teacherId = req.user.id;
  const assigned = teachingGroups(teacherId);
  const [groups, saved] = await Promise.all([
    db.studyGroup.findMany({
      where: {
        campus: { active: true },
        cycle: { published: true, start: { lte: date }, end: { gte: date } },
        ...assigned,
      },
      include: { ...groupDetailsInclude, schedules: { select: scheduleDetails } },
    }),
    db.attendanceSession.findMany({
      where: { classDate: date, OR: [{ teacherId }, { group: assigned }] },
      include: { group: { select: groupDetails } },
    }),
  ]);
  const recorded = new Set(saved.map(slotId));
  const sessions = [
    ...saved.filter((session) => session.teacherId === teacherId),
    ...groups.flatMap((group) => scheduledSessions(group, date, teacherId))
      .filter((session) => !recorded.has(slotId(session))),
  ];
  const now = Date.now();
  res.json(sessions.sort((a, b) => a.fromMin - b.fromMin || a.groupId - b.groupId)
    .map((session) => sessionView(session, now)));
});

const sessionRoute = "/docente/asistencia/:date/:groupId/:fromMin";
attendance.get(sessionRoute, async (req, res) => {
  const session = await findSession(db, slotParams(req.params), req.user.id);
  res.json({ ...sessionView(session, Date.now()), students: await roster(db, session) });
});

function readMarks(input) {
  if (!Array.isArray(input) || !input.length)
    fail(422, "Marca la asistencia de todos los estudiantes.");
  const marks = new Map();
  for (const mark of input) {
    const id = field(mark?.enrollmentId, "matrícula", { max: 36 });
    if (!statuses.has(mark.status) || marks.has(id)) fail(422, "Revisa las marcas de asistencia.");
    const note = mark.status === "JUSTIFICADA"
      ? field(mark.note, "motivo de la justificación", { max: 300 })
      : null;
    marks.set(id, { enrollmentId: id, status: mark.status, note });
  }
  return marks;
}

attendance.put(sessionRoute, async (req, res) => {
  const slot = slotParams(req.params);
  const { version, marks: rawMarks } = req.body ?? {};
  if (!Number.isInteger(version) || version < 0) fail(422, "Revisa la versión de la lista.");
  const marks = readMarks(rawMarks);
  const result = await db.$transaction(async (tx) => {
    await tx.$queryRaw`SELECT id FROM StudyGroup WHERE id = ${slot.groupId} FOR UPDATE`;
    const session = await findSession(tx, slot, req.user.id);
    const now = Date.now();
    const view = sessionView(session, now);
    if (!view.canEdit) fail(409, "La clase debe haber empezado y el plazo de 24 horas después de su fin debe seguir abierto.");
    if (version !== view.version) fail(409, "La asistencia cambió. Vuelve a cargar la lista antes de editarla.");
    const students = await roster(tx, session);
    if (students.length !== marks.size || students.some(({ enrollmentId }) => !marks.has(enrollmentId)))
      fail(409, "La lista de estudiantes cambió. Vuelve a cargarla y revisa las marcas.");
    if (session.id) {
      for (const student of students) {
        const mark = marks.get(student.enrollmentId);
        if (student.status === mark.status && student.note === mark.note) continue;
        await tx.attendanceMark.update({
          where: { sessionId_enrollmentId: { sessionId: session.id, enrollmentId: student.enrollmentId } },
          data: { status: mark.status, note: mark.note },
        });
      }
      await tx.attendanceSession.update({ where: { id: session.id }, data: { version: { increment: 1 } } });
    } else {
      await tx.attendanceSession.create({ data: {
        ...slot,
        teacherId: req.user.id,
        untilMin: session.untilMin,
        courseName: session.courseName,
        roomName: session.roomName,
        marks: { createMany: { data: [...marks.values()] } },
      } });
    }
    return {
      ...view,
      version: view.version + 1,
      students: students.map((student) => ({ ...student, ...marks.get(student.enrollmentId) })),
    };
  }, { isolationLevel: "ReadCommitted" });
  res.json(result);
});

attendance.get("/estudiante/asistencia", authenticate, roles("ESTUDIANTE"), async (req, res) => {
  const requested = req.query.mes ?? todayInLima().slice(0, 7);
  if (typeof requested !== "string") fail(422, "Selecciona un mes válido.");
  const first = classDate(requested + "-01");
  const month = dayKey(first).slice(0, 7);
  const last = new Date(+first);
  last.setUTCMonth(last.getUTCMonth() + 1, 0);
  const marks = await db.attendanceMark.findMany({
    where: {
      enrollment: { userId: req.user.id },
      session: { classDate: { gte: first, lte: last } },
    },
    orderBy: [{ session: { classDate: "asc" } }, { session: { fromMin: "asc" } }, { sessionId: "asc" }],
    select: {
      sessionId: true, status: true, note: true,
      session: { select: {
        classDate: true, courseName: true, fromMin: true, untilMin: true,
        group: { select: { name: true, cycle: { select: { name: true } } } },
      } },
    },
  });
  res.json({ month, records: marks.map(({ session, ...mark }) => ({
    ...mark,
    date: dayKey(session.classDate),
    course: session.courseName,
    fromMin: session.fromMin,
    untilMin: session.untilMin,
    group: session.group.name,
    cycle: session.group.cycle.name,
  })) });
});
