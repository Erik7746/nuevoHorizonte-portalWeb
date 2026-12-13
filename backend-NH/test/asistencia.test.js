import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { test } from "node:test";
import bcrypt from "bcryptjs";
import { db } from "../src/db.js";

test("Asistencia por clase con lista confirmada, permisos, edición y consulta mensual", {
  skip: process.env.TEST_PORTAL !== "1",
}, async (t) => {
  assert.notEqual(process.env.NODE_ENV, "production");
  const run = randomUUID();
  const campusId = "qa-asistencia-" + run;
  const password = randomUUID();
  const passwordHash = await bcrypt.hash(password, 12);
  const users = [];
  const hour = 3600000;
  const dayMs = 24 * hour;
  const oneHourAgoInLima = new Date(Date.now() - 6 * hour);
  const date = oneHourAgoInLima.toISOString().slice(0, 10);
  const classDate = new Date(date + "T00:00:00Z");
  const fromMin = oneHourAgoInLima.getUTCHours() * 60 + oneHourAgoInLima.getUTCMinutes();
  const untilMin = Math.min(fromMin + 30, 1440);
  const start = new Date(+classDate + 5 * hour + fromMin * 60000);
  const early = new Date(+start - hour);

  t.after(async () => {
    await db.attendanceSession.deleteMany({ where: { group: { campusId } } });
    await db.payment.deleteMany({ where: { enrollment: { group: { campusId } } } });
    await db.enrollment.deleteMany({ where: { group: { campusId } } });
    await db.studyGroup.deleteMany({ where: { campusId } });
    await db.cycle.deleteMany({ where: { campusId } });
    await db.classroom.deleteMany({ where: { campusId } });
    await db.course.deleteMany({ where: { campusId } });
    await db.user.deleteMany({ where: { id: { in: users } } });
    await db.campus.deleteMany({ where: { id: campusId } });
    await db.$disconnect();
  });

  async function call(status, method, route, cookie, body) {
    const response = await fetch(process.env.WEB_ORIGIN + "/api/v1" + route, {
      method,
      headers: {
        "Content-Type": "application/json",
        "X-Portal-Request": "web",
        ...(cookie ? { Cookie: cookie } : {}),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const data = await response.json();
    if (status !== null) assert.equal(response.status, status, method + " " + route + " " + JSON.stringify(data));
    return { data, status: response.status, cookie: response.headers.getSetCookie()[0]?.split(";")[0] };
  }

  async function account(alias, role, login = true) {
    const email = `${alias}-${run}@example.test`;
    const user = await db.user.create({
      data: { email, role, name: alias, surname: "QA", passwordHash, verifiedAt: early },
    });
    users.push(user.id);
    return {
      id: user.id,
      cookie: login ? (await call(200, "POST", "/auth/sesion", null, { identifier: email, password })).cookie : null,
    };
  }

  await db.campus.create({ data: { id: campusId, name: "Sede QA", address: "Dirección QA", hours: "A demanda" } });
  const cycle = await db.cycle.create({ data: {
    slug: campusId, campusId, name: "Ciclo QA", period: campusId, summary: "Pruebas de asistencia",
    weeks: 4, start: new Date(+classDate - 14 * dayMs), end: new Date(+classDate + 14 * dayMs),
    opens: new Date(+classDate - 14 * dayMs), closes: new Date(+classDate + 14 * dayMs), tuition: 100,
    priceUnit: "mes", fee: 50, areas: ["Ingenierías"], courses: ["Geometría QA"], universities: [],
    published: true, rank: 0,
  } });
  const teacher = await account("docente", "DOCENTE");
  const outsider = await account("otrodocente", "DOCENTE");
  const student = await account("estudiante", "ESTUDIANTE");
  const second = await account("segundo", "ESTUDIANTE");
  const pending = await account("pendiente", "ESTUDIANTE");
  const late = await account("confirmado-tarde", "ESTUDIANTE", false);
  const cashier = await account("caja", "PERSONAL_ADMINISTRATIVO", false);
  const course = await db.course.create({ data: { campusId, name: "Geometría QA" } });
  const room = await db.classroom.create({ data: { campusId, name: "Aula QA", capacity: 10 } });
  const days = [classDate.getUTCDay()];
  const group = await db.studyGroup.create({ data: {
    campusId, cycleId: cycle.slug, name: "Grupo QA", shift: "Mañana", room: room.name,
    capacity: 10, roomCapacity: 10, fromMin, untilMin, days,
    schedules: { create: { roomId: room.id, courseId: course.id, teacherId: teacher.id, days, fromMin, untilMin } },
  } });
  const enrollment = (user, state, payment) => db.enrollment.create({ data: {
    userId: user.id, groupId: group.id, period: cycle.period, area: "Ingenierías", state,
    createdAt: early, expiresAt: new Date(+start + dayMs), termsVersion: "v1",
    requestKey: randomUUID(), requestHash: "a".repeat(64), ...(payment ? { payment: { create: payment } } : {}),
  } });
  const confirmed = await enrollment(student, "CONFIRMADA");
  const otherEnrollment = await enrollment(second, "CONFIRMADA");
  const reservation = await enrollment(pending, "RESERVADA");
  await enrollment(late, "CONFIRMADA", {
    amount: 50, state: "PAGADO",
    cashDecisions: { create: { staffId: cashier.id, decision: "APROBADO", createdAt: new Date(+start + 60000) } },
  });

  const monthPath = "/estudiante/asistencia?mes=" + date.slice(0, 7);
  const schedulePath = "/docente/asistencia";
  const slot = `${schedulePath}/${date}/${group.id}/${fromMin}`;
  await call(401, "GET", schedulePath);
  await call(403, "GET", slot, student.cookie);
  await call(403, "GET", monthPath, teacher.cookie);
  await call(404, "GET", slot, outsider.cookie);
  const list = (await call(200, "GET", schedulePath + "?fecha=" + date, teacher.cookie)).data;
  assert.equal(list.find(({ groupId }) => groupId === group.id)?.canEdit, true);
  const details = (await call(200, "GET", slot, teacher.cookie)).data;
  assert.equal(details.version, 0);
  assert.deepEqual(new Set(details.students.map(({ enrollmentId }) => enrollmentId)), new Set([confirmed.id, otherEnrollment.id]));
  assert.ok(details.students.every(({ status }) => status === null));

  const records = [
    { enrollmentId: confirmed.id, status: "JUSTIFICADA", note: "Aviso recibido en clase" },
    { enrollmentId: otherEnrollment.id, status: "TARDANZA" },
  ];
  await call(422, "PUT", slot, teacher.cookie, { version: 0, marks: [{ ...records[0], note: "" }, records[1]] });
  await call(409, "PUT", slot, teacher.cookie, {
    version: 0, marks: [records[0], { ...records[1], enrollmentId: reservation.id }],
  });
  await call(404, "PUT", slot, outsider.cookie, { version: 0, marks: records });
  const future = new Date(+classDate + 7 * dayMs).toISOString().slice(0, 10);
  await call(409, "PUT", `${schedulePath}/${future}/${group.id}/${fromMin}`, teacher.cookie, { version: 0, marks: records });
  const writes = await Promise.all([
    call(null, "PUT", slot, teacher.cookie, { version: 0, marks: records }),
    call(null, "PUT", slot, teacher.cookie, { version: 0, marks: records }),
  ]);
  assert.deepEqual(writes.map(({ status }) => status).sort(), [200, 409]);
  const saved = (await call(200, "GET", slot, teacher.cookie)).data;
  assert.equal(saved.version, 1);
  assert.deepEqual(saved.students.find(({ enrollmentId }) => enrollmentId === confirmed.id).note, records[0].note);

  const ownMonth = (await call(200, "GET", monthPath, student.cookie)).data;
  assert.equal(ownMonth.records.length, 1);
  assert.equal(ownMonth.records[0].status, "JUSTIFICADA");
  assert.equal(ownMonth.records[0].course, "Geometría QA");
  assert.equal((await call(200, "GET", monthPath, second.cookie)).data.records[0].status, "TARDANZA");
  assert.deepEqual((await call(200, "GET", monthPath, pending.cookie)).data.records, []);

  await call(200, "PUT", slot, teacher.cookie, {
    version: 1, marks: [{ enrollmentId: confirmed.id, status: "PRESENTE" }, records[1]],
  });
  await db.scheduleBlock.updateMany({ where: { groupId: group.id }, data: { teacherId: outsider.id } });
  await db.studyGroup.update({ where: { id: group.id }, data: { scheduleChangedAt: new Date() } });
  const history = (await call(200, "GET", slot, teacher.cookie)).data;
  assert.equal(history.version, 2);
  await call(404, "GET", slot, outsider.cookie);
  const updated = (await call(200, "GET", monthPath, student.cookie)).data.records[0];
  assert.equal(updated.status, "PRESENTE");
  assert.equal(updated.note, null);
});
