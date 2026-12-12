import { Router } from "express";
import { db } from "./db.js";
import { authenticate, roles } from "./auth.js";
import { schedulesOverlap } from "./scheduling.js";
import { fail, field } from "./validation.js";

const dayMs = 86400000;
const teacherFilter = { role: "DOCENTE", enabled: true, verifiedAt: { not: null } };
const groupSchedules = {
  include: { room: { select: { name: true, capacity: true, active: true } } },
  orderBy: { id: "asc" },
};

export const academic = Router();
academic.use(authenticate, roles("COORDINADOR_ACADEMICO"));

async function campusScope(client, userId) {
  const scopes = await client.staffScope.findMany({
    where: { userId },
    select: { campusId: true },
  });
  return scopes.map(({ campusId }) => campusId);
}

function integer(value, label, min = 1, max = 2147483647) {
  if (!Number.isInteger(value) || value < min || value > max)
    fail(422, "Revisa el campo " + label + ".");
  return value;
}

function textList(value, label, required = false) {
  if (!Array.isArray(value) || (required && !value.length))
    fail(422, "Revisa el campo " + label + ".");
  return [...new Set(value.map((item) => field(item, label)))];
}

function boolean(value, label) {
  if (typeof value !== "boolean") fail(422, "Revisa el campo " + label + ".");
  return value;
}

function civil(value, label) {
  if (typeof value !== "string" || !/^[1-9]\d{3}-\d{2}-\d{2}$/.test(value))
    fail(422, "Revisa el campo " + label + ".");
  const date = new Date(value + "T00:00:00.000Z");
  if (!Number.isFinite(+date) || date.toISOString().slice(0, 10) !== value)
    fail(422, "Revisa el campo " + label + ".");
  return date;
}

function timestamp(value, label) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}T(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d{1,3})?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/.test(value))
    fail(422, "Revisa el campo " + label + ".");
  civil(value.slice(0, 10), label);
  const date = new Date(value);
  if (!Number.isFinite(+date) || date.getUTCFullYear() < 1000 || date.getUTCFullYear() > 9999)
    fail(422, "Revisa el campo " + label + ".");
  return date;
}

function amount(value, label) {
  const decimal = typeof value === "number" ? String(value) : value;
  if (typeof decimal !== "string" || !/^\d{1,8}(?:[.,]\d{1,2})?$/.test(decimal.trim()))
    fail(422, "Revisa el campo " + label + ".");
  return decimal.trim().replace(",", ".");
}

function cycleData(body) {
  const slug = field(body.slug, "identificador", { max: 100 });
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))
    fail(422, "Usa letras minúsculas, números y guiones en el identificador.");
  const start = civil(body.start, "inicio de clases");
  const end = civil(body.end, "fin de clases");
  const opens = timestamp(body.opens, "apertura de admisión");
  const closes = timestamp(body.closes, "cierre de admisión");
  if (start > end || opens >= closes || closes >= +end + dayMs + 5 * 3600000)
    fail(422, "Revisa el orden de las fechas de clases y admisión.");
  if (!Array.isArray(body.courseIds)) fail(422, "Revisa los cursos del ciclo.");
  return {
    slug,
    campusId: field(body.campusId, "sede"),
    name: field(body.name, "nombre"),
    period: field(body.period, "periodo"),
    summary: field(body.summary, "descripción", { max: 191 }),
    weeks: integer(body.weeks, "semanas"),
    start,
    end,
    opens,
    closes,
    tuition: amount(body.tuition, "precio"),
    fee: amount(body.fee, "derecho de matrícula"),
    priceUnit: field(body.priceUnit, "unidad del precio"),
    areas: textList(body.areas, "áreas", true),
    universities: textList(body.universities, "universidades"),
    published: boolean(body.published, "publicación"),
    courseIds: [...new Set(body.courseIds.map((id) => integer(id, "curso")))],
  };
}

function scheduleData(block) {
  if (!block || !Array.isArray(block.days) || !block.days.length)
    fail(422, "Selecciona los días de cada horario.");
  const fromMin = integer(block.fromMin, "hora de inicio", 0, 1439);
  const untilMin = integer(block.untilMin, "hora de fin", 1, 1440);
  if (fromMin >= untilMin) fail(422, "La hora de fin debe ser posterior al inicio.");
  return {
    courseId: integer(block.courseId, "curso"),
    roomId: integer(block.roomId, "aula"),
    teacherId: block.teacherId == null || block.teacherId === ""
      ? null
      : field(block.teacherId, "docente", { max: 36 }),
    days: [...new Set(block.days.map((day) => integer(day, "día", 0, 6)))].sort((a, b) => a - b),
    fromMin,
    untilMin,
  };
}

function scopesGroup(cycle, campusId) {
  return cycle.campusId === campusId || cycle.groups.some((group) => group.campusId === campusId);
}

function editableCycle(cycle, campuses) {
  return campuses.includes(cycle.campusId) &&
    cycle.groups.every((group) => campuses.includes(group.campusId));
}

const visibleCycle = {
  groups: { select: { campusId: true } },
  courseLinks: { select: { courseId: true } },
};

academic.get("/", async (req, res) => {
  const campusIds = await campusScope(db, req.user.id);
  const byCampus = { campusId: { in: campusIds } };
  const [campuses, cycles, courses, rooms, groups, teachers] = await Promise.all([
    db.campus.findMany({ where: { id: { in: campusIds } }, orderBy: { name: "asc" } }),
    db.cycle.findMany({
      where: { OR: [byCampus, { groups: { some: byCampus } }] },
      include: visibleCycle,
      orderBy: [{ start: "desc" }, { name: "asc" }],
    }),
    db.course.findMany({ where: byCampus, orderBy: { name: "asc" } }),
    db.classroom.findMany({ where: byCampus, orderBy: { name: "asc" } }),
    db.studyGroup.findMany({
      where: byCampus,
      include: {
        schedules: { orderBy: { id: "asc" } },
        _count: { select: { reservations: { where: activeEnrollments(new Date()) } } },
      },
      orderBy: [{ cycleId: "asc" }, { name: "asc" }],
    }),
    db.user.findMany({
      where: teacherFilter,
      select: { id: true, name: true, surname: true },
      orderBy: [{ surname: "asc" }, { name: "asc" }],
    }),
  ]);
  const visibleCourseIds = new Set(courses.map(({ id }) => id));
  res.json({
    campuses,
    cycles: cycles.map(({ groups: cycleGroups, courseLinks, ...cycle }) => {
      const scopedCycle = { ...cycle, groups: cycleGroups };
      return {
        ...cycle,
        editable: editableCycle(scopedCycle, campusIds),
        campusIds: campusIds.filter((campusId) => scopesGroup(scopedCycle, campusId)),
        courseIds: courseLinks.map(({ courseId }) => courseId).filter((id) => visibleCourseIds.has(id)),
      };
    }),
    courses,
    rooms,
    groups: groups.map(({ _count, ...group }) => ({
      ...group,
      available: Math.max(0, Math.min(group.capacity, group.roomCapacity) - _count.reservations),
    })),
    teachers,
  });
});

function campusAllowed(campusIds, campusId) {
  if (!campusIds.includes(campusId)) fail(403, "La sede está fuera de tu ámbito.");
}

async function academicWrite(req, work, { lockGroups = false } = {}) {
  try {
    return await db.$transaction(async (tx) => {
      // All schedule writers share this order, including cross-campus teacher assignments.
      await tx.$queryRaw`SELECT id FROM Campus ORDER BY id FOR UPDATE`;
      const campusIds = await campusScope(tx, req.user.id);
      if (lockGroups) await tx.$queryRaw`SELECT id FROM StudyGroup ORDER BY id FOR UPDATE`;
      return work(tx, campusIds);
    }, { isolationLevel: "ReadCommitted" });
  } catch (error) {
    if (error.code === "P2002") fail(409, "Ya existe un registro con ese identificador o nombre.");
    throw error;
  }
}

function blocksOf(group) {
  if (group.schedules.length)
    return group.schedules.map((block) => ({ ...block, roomName: block.room.name }));
  return [{
    days: group.days,
    fromMin: group.fromMin,
    untilMin: group.untilMin,
    roomName: group.room,
    teacherId: group.teacherId,
  }];
}

function sameRoom(a, first, b, second) {
  if (first.campusId !== second.campusId) return false;
  if (a.roomId && b.roomId) return a.roomId === b.roomId;
  return a.roomName.toLocaleLowerCase("es-PE") === b.roomName.toLocaleLowerCase("es-PE");
}

async function schedulingGroups(tx) {
  return tx.studyGroup.findMany({
    include: {
      cycle: { select: { start: true, end: true, published: true } },
      schedules: groupSchedules,
    },
  });
}

function checkConflicts(group, groups) {
  const ownBlocks = blocksOf(group);
  ownBlocks.forEach((block, index) => {
    if (ownBlocks.slice(index + 1).some((other) => schedulesOverlap(block, group.cycle, other, group.cycle)))
      fail(409, "Los horarios del grupo se superponen.");
    for (const other of groups) {
      if (other.id === group.id) continue;
      for (const candidate of blocksOf(other)) {
        if (!schedulesOverlap(block, group.cycle, candidate, other.cycle)) continue;
        if (sameRoom(block, group, candidate, other))
          fail(409, "El aula ya tiene un grupo en ese horario.");
        if (block.teacherId && block.teacherId === candidate.teacherId)
          fail(409, "El docente ya tiene otro grupo en ese horario.");
      }
    }
  });
}

const activeEnrollments = (now) => ({
  OR: [{ state: "CONFIRMADA" }, { state: "RESERVADA", expiresAt: { gt: now } }],
});

async function checkStudentTimes(tx, affected, groups) {
  const affectedIds = affected.map(({ id }) => id);
  const active = activeEnrollments(new Date());
  const students = await tx.enrollment.findMany({
    where: { ...active, groupId: { in: affectedIds } },
    select: { userId: true, groupId: true },
  });
  if (!students.length) return;
  const otherEnrollments = await tx.enrollment.findMany({
    where: { ...active, userId: { in: [...new Set(students.map(({ userId }) => userId))] } },
    select: { userId: true, groupId: true },
  });
  const entriesByStudent = new Map();
  for (const entry of otherEnrollments) {
    if (!entriesByStudent.has(entry.userId)) entriesByStudent.set(entry.userId, []);
    entriesByStudent.get(entry.userId).push(entry.groupId);
  }
  const groupById = new Map(groups.map((group) => [group.id, group]));
  for (const { userId, groupId } of students) {
    const group = groupById.get(groupId);
    for (const otherId of entriesByStudent.get(userId)) {
      if (otherId === groupId) continue;
      const other = groupById.get(otherId);
      if (blocksOf(group).some((a) => blocksOf(other).some((b) => schedulesOverlap(a, group.cycle, b, other.cycle))))
        fail(409, "El cambio de horario se cruza con otra matrícula vigente de un estudiante.");
    }
  }
}

function todayInLima() {
  const today = new Date(Date.now() - 5 * 3600000);
  today.setUTCHours(0, 0, 0, 0);
  return today;
}

async function cycleCourses(tx, campusId, courseIds, published) {
  const courses = await tx.course.findMany({
    where: { campusId, id: { in: courseIds } },
    select: { id: true, name: true, active: true },
  });
  if (courses.length !== courseIds.length)
    fail(422, "Selecciona cursos del catálogo de la sede.");
  if (published && (!courses.length || courses.some((course) => !course.active)))
    fail(422, "Para publicar el ciclo, selecciona cursos activos.");
  const names = new Map(courses.map(({ id, name }) => [id, name]));
  return courseIds.map((id) => names.get(id));
}

academic.post("/ciclos", async (req, res) => {
  const { courseIds, ...data } = cycleData(req.body ?? {});
  const saved = await academicWrite(req, async (tx, campusIds) => {
    campusAllowed(campusIds, data.campusId);
    if (data.published) fail(422, "Crea el ciclo como borrador y agrega un grupo antes de publicarlo.");
    const courses = await cycleCourses(tx, data.campusId, courseIds, data.published);
    const { _max } = await tx.cycle.aggregate({ _max: { rank: true } });
    return tx.cycle.create({
      data: {
        ...data,
        courses,
        rank: (_max.rank ?? -1) + 1,
        courseLinks: { create: courseIds.map((courseId) => ({ courseId })) },
      },
    });
  });
  res.status(201).json(saved);
});

academic.patch("/ciclos/:id", async (req, res) => {
  const { courseIds, ...data } = cycleData(req.body ?? {});
  const saved = await academicWrite(req, async (tx, campusIds) => {
    const current = await tx.cycle.findFirst({
      where: { slug: req.params.id },
      include: visibleCycle,
    });
    if (!current || !campusIds.some((campusId) => scopesGroup(current, campusId)))
      fail(404, "Ciclo no encontrado.");
    if (!editableCycle(current, campusIds))
      fail(403, "Los datos comunes de este ciclo son de solo lectura para tu cuenta.");
    if (current.slug !== data.slug || current.campusId !== data.campusId)
      fail(422, "El identificador y la sede del ciclo se conservan al editarlo.");
    const courses = await cycleCourses(tx, data.campusId, courseIds, data.published);
    const removedIds = current.courseLinks.map(({ courseId }) => courseId).filter((id) => !courseIds.includes(id));
    if (removedIds.length && await tx.scheduleBlock.count({
      where: { group: { cycleId: current.slug }, courseId: { in: removedIds } },
    })) fail(409, "Cambia los horarios que usan el curso antes de quitarlo del ciclo.");

    const groups = await schedulingGroups(tx);
    const affected = groups.filter((group) => group.cycleId === current.slug);
    if (data.published && !affected.length)
      fail(422, "Agrega al menos un grupo antes de publicar el ciclo.");
    if (data.published && affected.some((group) => group.schedules.some((block) => !block.room.active)))
      fail(422, "Para publicar el ciclo, revisa las aulas activas de sus horarios.");
    const enrollmentScope = { groupId: { in: affected.map(({ id }) => id) } };
    if (current.period !== data.period && await tx.enrollment.count({ where: enrollmentScope }))
      fail(409, "El periodo se conserva porque el ciclo tiene matrículas registradas.");
    const now = new Date();
    const active = await tx.enrollment.findMany({
      where: { ...enrollmentScope, ...activeEnrollments(now) },
      select: { state: true, expiresAt: true, area: true },
    });
    if (active.length && !data.published && current.end >= todayInLima())
      fail(409, "El ciclo tiene reservas o matrículas vigentes.");
    if (active.some(({ area }) => !data.areas.includes(area)))
      fail(409, "Conserva las áreas que ya tienen matrículas vigentes.");
    if (active.some(({ state, expiresAt }) => state === "RESERVADA" && expiresAt > data.closes))
      fail(409, "El cierre de admisión debe respetar el vencimiento de las reservas vigentes.");

    if (+current.start !== +data.start || +current.end !== +data.end) {
      for (const group of affected) group.cycle = { ...group.cycle, start: data.start, end: data.end };
      for (const group of affected) checkConflicts(group, groups);
      await checkStudentTimes(tx, affected, groups);
    }
    const addedIds = courseIds.filter((id) => !current.courseLinks.some((link) => link.courseId === id));
    return tx.cycle.update({
      where: { slug: current.slug },
      data: {
        ...data,
        courses,
        courseLinks: {
          deleteMany: { courseId: { in: removedIds } },
          create: addedIds.map((courseId) => ({ courseId })),
        },
      },
    });
  }, { lockGroups: true });
  res.json(saved);
});

function catalogData(body) {
  return {
    campusId: field(body.campusId, "sede"),
    name: field(body.name, "nombre"),
    active: boolean(body.active, "estado"),
  };
}

academic.post("/cursos", async (req, res) => {
  const data = catalogData(req.body ?? {});
  const saved = await academicWrite(req, (tx, campusIds) => {
    campusAllowed(campusIds, data.campusId);
    return tx.course.create({ data });
  });
  res.status(201).json(saved);
});

academic.patch("/cursos/:id", async (req, res) => {
  const id = integer(Number(req.params.id), "curso");
  const data = catalogData(req.body ?? {});
  const saved = await academicWrite(req, async (tx, campusIds) => {
    const current = await tx.course.findFirst({ where: { id, campusId: { in: campusIds } } });
    if (!current) fail(404, "Curso no encontrado.");
    if (current.campusId !== data.campusId) fail(422, "La sede del curso se conserva al editarlo.");
    if (current.active && !data.active) {
      const end = { gte: todayInLima() };
      const [publishedLinks, scheduled] = await Promise.all([
        tx.cycleCourse.count({ where: { courseId: id, cycle: { published: true, end } } }),
        tx.scheduleBlock.count({ where: { courseId: id, group: { cycle: { end } } } }),
      ]);
      if (publishedLinks || scheduled)
        fail(409, "El curso está en uso en un ciclo publicado o un horario vigente.");
    }
    const updated = await tx.course.update({ where: { id }, data });
    if (current.name !== data.name) {
      const cycles = await tx.cycle.findMany({
        where: { courseLinks: { some: { courseId: id } } },
        select: {
          slug: true,
          campusId: true,
          courses: true,
          groups: { select: { campusId: true } },
          courseLinks: { select: { course: { select: { name: true } } } },
        },
      });
      for (const cycle of cycles) {
        if (!editableCycle(cycle, campusIds)) continue;
        const names = cycle.courseLinks.map(({ course }) => course.name);
        const renamed = cycle.courses.map((name) => name === current.name ? data.name : name);
        await tx.cycle.update({ where: { slug: cycle.slug }, data: { courses: [...new Set([...renamed, ...names])] } });
      }
    }
    return updated;
  });
  res.json(saved);
});

function classroomData(body) {
  return { ...catalogData(body), capacity: integer(body.capacity, "aforo") };
}

academic.post("/aulas", async (req, res) => {
  const data = classroomData(req.body ?? {});
  const saved = await academicWrite(req, (tx, campusIds) => {
    campusAllowed(campusIds, data.campusId);
    return tx.classroom.create({ data });
  });
  res.status(201).json(saved);
});

academic.patch("/aulas/:id", async (req, res) => {
  const id = integer(Number(req.params.id), "aula");
  const data = classroomData(req.body ?? {});
  const saved = await academicWrite(req, async (tx, campusIds) => {
    const current = await tx.classroom.findFirst({ where: { id, campusId: { in: campusIds } } });
    if (!current) fail(404, "Aula no encontrada.");
    if (current.campusId !== data.campusId) fail(422, "La sede del aula se conserva al editarla.");
    const today = todayInLima();
    const groups = await tx.studyGroup.findMany({
      where: {
        campusId: data.campusId,
        OR: [{ schedules: { some: { roomId: id } } }, { schedules: { none: {} }, room: current.name }],
      },
      include: { cycle: { select: { end: true } }, schedules: groupSchedules },
    });
    const currentGroups = groups.filter((group) => group.cycle.end >= today);
    if (current.active && !data.active && currentGroups.length)
      fail(409, "Cambia los horarios vigentes que usan esta aula antes de desactivarla.");
    if (current.capacity !== data.capacity && currentGroups.some((group) => group.capacity > data.capacity))
      fail(409, "El aforo no puede quedar por debajo de la capacidad de los grupos vigentes que usan el aula.");
    const updated = await tx.classroom.update({ where: { id }, data });
    for (const group of groups) {
      const firstRoom = group.schedules[0];
      const room = !firstRoom || firstRoom.roomId === id ? data.name : group.room;
      let roomCapacity = group.roomCapacity;
      if (current.capacity !== data.capacity) {
        roomCapacity = group.schedules.length
          ? Math.min(...group.schedules.map((block) => block.roomId === id ? data.capacity : block.room.capacity))
          : data.capacity;
      }
      if (room !== group.room || roomCapacity !== group.roomCapacity) {
        await tx.studyGroup.update({ where: { id: group.id }, data: { room, roomCapacity } });
      }
    }
    return updated;
  }, { lockGroups: true });
  res.json(saved);
});

function groupData(body) {
  if (!Array.isArray(body.schedules) || !body.schedules.length)
    fail(422, "Agrega al menos un horario para el grupo.");
  return {
    cycleId: field(body.cycleId, "ciclo"),
    campusId: field(body.campusId, "sede"),
    name: field(body.name, "nombre"),
    shift: field(body.shift, "turno"),
    capacity: integer(body.capacity, "capacidad"),
    schedules: body.schedules.map(scheduleData),
  };
}

async function assignBlocks(tx, cycle, campusId, schedules) {
  const courseIds = new Set(cycle.courseLinks.map(({ courseId }) => courseId));
  const teacherIds = [...new Set(schedules.map(({ teacherId }) => teacherId).filter(Boolean))];
  const [rooms, courses, teachers] = await Promise.all([
    tx.classroom.findMany({ where: { active: true, campusId, id: { in: schedules.map(({ roomId }) => roomId) } } }),
    tx.course.findMany({ where: { active: true, campusId, id: { in: schedules.map(({ courseId }) => courseId) } } }),
    tx.user.findMany({ where: { ...teacherFilter, id: { in: teacherIds } }, select: { id: true } }),
  ]);
  const availableCourses = new Set(courses.map(({ id }) => id));
  if (schedules.some(({ courseId }) => !courseIds.has(courseId) || !availableCourses.has(courseId)))
    fail(422, "Cada horario debe usar un curso activo del ciclo y de la sede.");
  if (teachers.length !== teacherIds.length) fail(422, "Selecciona docentes activos con cuenta verificada.");
  const roomById = new Map(rooms.map((room) => [room.id, room]));
  return schedules.map((block) => {
    const room = roomById.get(block.roomId);
    if (!room) fail(422, "Cada horario debe usar un aula activa de la sede.");
    return { ...block, room };
  });
}

function scheduleKey(block, includeCourse = true) {
  return JSON.stringify([
    block.roomId,
    block.teacherId,
    [...block.days].sort((a, b) => a - b),
    block.fromMin,
    block.untilMin,
    includeCourse ? block.courseId : null,
  ]);
}

async function saveGroup(tx, campusIds, input, id) {
  const { schedules, ...data } = input;
  const previous = id === undefined ? null : await tx.studyGroup.findFirst({
    where: { id, campusId: { in: campusIds } },
    include: { schedules: groupSchedules },
  });
  if (id !== undefined && !previous) fail(404, "Grupo no encontrado.");
  campusAllowed(campusIds, data.campusId);
  if (previous && (previous.campusId !== data.campusId || previous.cycleId !== data.cycleId))
    fail(422, "La sede y el ciclo del grupo se conservan al editarlo.");
  const cycle = await tx.cycle.findFirst({ where: { slug: data.cycleId }, include: visibleCycle });
  if (!cycle || !scopesGroup(cycle, data.campusId)) fail(404, "Ciclo no disponible en esta sede.");
  const blocks = await assignBlocks(tx, cycle, data.campusId, schedules);
  const first = blocks[0];
  const roomCapacity = Math.min(...blocks.map((block) => block.room.capacity));
  if (data.capacity > roomCapacity) fail(422, "La capacidad del grupo supera el aforo de sus aulas.");
  if (previous && data.capacity < previous.capacity) {
    const occupied = await tx.enrollment.count({ where: { groupId: id, ...activeEnrollments(new Date()) } });
    if (data.capacity < occupied) fail(409, "La capacidad no puede quedar por debajo de los cupos ocupados.");
  }

  const changedResources = !previous || blocks.length !== previous.schedules.length ||
    blocks.some((block, index) => scheduleKey(block, false) !== scheduleKey(previous.schedules[index], false));
  if (changedResources) {
    const groups = await schedulingGroups(tx);
    const updated = { id, ...data, cycle, schedules: blocks };
    checkConflicts(updated, groups);
    if (previous) {
      await checkStudentTimes(tx, [updated], groups.map((group) => group.id === id ? updated : group));
    }
  }
  Object.assign(data, {
    room: first.room.name,
    roomCapacity,
    teacherId: first.teacherId,
    days: first.days,
    fromMin: first.fromMin,
    untilMin: first.untilMin,
  });
  const include = { schedules: { orderBy: { id: "asc" } } };
  if (!previous) {
    return tx.studyGroup.create({ data: { ...data, schedules: { create: schedules } }, include });
  }
  if (changedResources || blocks.some((block, index) => block.courseId !== previous.schedules[index].courseId))
    data.schedules = { deleteMany: {}, create: schedules };
  return tx.studyGroup.update({ where: { id }, data, include });
}

academic.post("/grupos", async (req, res) => {
  const data = groupData(req.body ?? {});
  const saved = await academicWrite(req, (tx, campusIds) => saveGroup(tx, campusIds, data), { lockGroups: true });
  res.status(201).json(saved);
});

academic.patch("/grupos/:id", async (req, res) => {
  const id = integer(Number(req.params.id), "grupo");
  const data = groupData(req.body ?? {});
  const saved = await academicWrite(req, (tx, campusIds) => saveGroup(tx, campusIds, data, id), { lockGroups: true });
  res.json(saved);
});
