import assert from "node:assert/strict";
import { randomInt, randomUUID } from "node:crypto";
import { readdir, readFile, unlink } from "node:fs/promises";
import { test } from "node:test";
import bcrypt from "bcryptjs";
import { db } from "../src/db.js";

test("El panel gestiona estudiantes e historial de matrículas respetando rol y sede", {
  skip: process.env.TEST_PORTAL !== "1",
}, async (t) => {
  assert.notEqual(process.env.NODE_ENV, "production");
  assert.equal(Boolean(process.env.SMTP_URL), false);
  const run = randomUUID();
  const campusId = "qa-admision-" + run;
  const remoteCampusId = campusId + "-remota";
  const campuses = { in: [campusId, remoteCampusId] };
  const password = randomUUID();
  const passwordHash = await bcrypt.hash(password, 12);
  const users = [];
  const mailFiles = new Set();

  t.after(async () => {
    await db.payment.deleteMany({ where: { enrollment: { group: { campusId: campuses } } } });
    await db.enrollment.deleteMany({ where: { group: { campusId: campuses } } });
    await db.studyGroup.deleteMany({ where: { campusId: campuses } });
    await db.cycle.deleteMany({ where: { campusId: campuses } });
    await db.staffScope.deleteMany({ where: { userId: { in: users } } });
    await db.user.deleteMany({ where: { id: { in: users } } });
    await db.campus.deleteMany({ where: { id: campuses } });
    for (const file of mailFiles) await unlink(file);
    await db.$disconnect();
  });

  async function call(status, method, path, cookie, body) {
    const response = await fetch(process.env.WEB_ORIGIN + "/api/v1" + path, {
      method,
      headers: {
        "X-Portal-Request": "web",
        "Content-Type": "application/json",
        ...(cookie ? { Cookie: cookie } : {}),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const data = response.status === 204 ? null : await response.json();
    assert.equal(response.status, status, `${method} ${path} ${JSON.stringify(data)}`);
    return { data, cookie: response.headers.getSetCookie()[0]?.split(";")[0] };
  }

  async function login(email) {
    return (await call(200, "POST", "/auth/sesion", null, { identifier: email, password })).cookie;
  }

  async function account(alias, role, campus) {
    const user = await db.user.create({ data: {
      email: alias + "-" + run + "@example.test",
      role, name: alias, surname: "QA", passwordHash, verifiedAt: new Date(),
      ...(campus ? { scopes: { create: { campusId: campus } } } : {}),
    } });
    users.push(user.id);
    return user;
  }

  async function activationFor(email) {
    for (const name of await readdir(".local/correo")) {
      const file = ".local/correo/" + name;
      const content = await readFile(file, "utf8");
      if (!content.startsWith("Para: " + email + "\n")) continue;
      const match = content.match(/activar-cuenta\?tipo=estudiante#token=([a-f0-9]+)/);
      if (match) {
        mailFiles.add(file);
        return match[1];
      }
    }
    assert.fail("Falta el enlace de alta de estudiante.");
  }

  await db.campus.createMany({ data: [
    { id: campusId, name: "Admisión QA", address: "Sede de prueba", hours: "Mañanas" },
    { id: remoteCampusId, name: "Admisión remota QA", address: "Sede de prueba remota", hours: "Tardes" },
  ] });
  const admin = await account("admin", "ADMINISTRADOR");
  const office = await account("oficina", "PERSONAL_ADMINISTRATIVO", campusId);
  const remote = await account("remoto", "PERSONAL_ADMINISTRATIVO", remoteCampusId);
  const coordinator = await account("coordinador", "COORDINADOR_ACADEMICO", campusId);
  const [adminSession, officeSession, remoteSession, coordinatorSession] = await Promise.all(
    [admin, office, remote, coordinator].map(({ email }) => login(email)),
  );
  const students = "/gestion/estudiantes";
  const enrollments = "/gestion/matriculas";
  await call(401, "GET", students);
  await call(403, "GET", enrollments, coordinatorSession);
  await call(403, "GET", students, coordinatorSession);

  const profile = {
    campusId, name: "Andrea", surname: "Prueba", dni: String(randomInt(10000000, 99999998)),
    email: "admision-" + run + "@example.test", phone: "900123456", birthday: "2000-01-01", school: "Colegio QA",
  };
  await call(403, "POST", students, remoteSession, profile);
  const { data: student } = await call(201, "POST", students, officeSession, profile);
  users.push(student.id);
  assert.equal(student.verifiedAt, null);
  assert.equal(Object.hasOwn(student, "passwordHash"), false);
  const studentPath = students + "/" + student.id;
  await call(404, "GET", studentPath, remoteSession);
  await call(404, "PATCH", studentPath, remoteSession, { phone: "999888777" });
  await call(409, "POST", students, officeSession, profile);
  const { data: roster } = await call(200, "GET", students + "?q=" + profile.dni, officeSession);
  assert.equal(roster.total, 1);
  assert.equal(roster.students[0].id, student.id);

  const token = await activationFor(profile.email);
  await call(422, "POST", "/auth/activar-cuenta", null, { token, password, tipo: "estudiante" });
  await call(200, "POST", "/auth/activar-cuenta", null, { token, password, consent: true, tipo: "estudiante" });
  await call(422, "POST", "/auth/activar-cuenta", null, { token, password, consent: true, tipo: "estudiante" });
  const studentSession = await login(profile.email);
  await call(403, "GET", students, studentSession);
  await call(403, "GET", enrollments, studentSession);
  await call(422, "PATCH", studentPath, officeSession, { name: "Ana" });
  const { data: updated } = await call(200, "PATCH", studentPath, officeSession, {
    name: "Ana", phone: "999888777", reason: "Rectificación con documento presentado.",
  });
  assert.equal(updated.name, "Ana");
  assert.equal(updated.phone, "999888777");
  const audit = await db.studentProfileRevision.findFirst({ where: { studentId: student.id } });
  assert.equal(audit.actorId, office.id);
  assert.equal(audit.reason, "Rectificación con documento presentado.");
  const { data: adminProfile } = await call(200, "GET", studentPath, adminSession);
  assert.ok(adminProfile.verifiedAt);

  const now = Date.now();
  const day = 86400000;
  async function createGroup(campus, name) {
    await db.cycle.create({ data: {
      slug: campus, campusId: campus, name: "Ciclo " + name, period: run, summary: "Auditoría QA",
      weeks: 4, start: new Date(now + day), end: new Date(now + 10 * day),
      opens: new Date(now - day), closes: new Date(now + day), tuition: 100,
      priceUnit: "mes", fee: 50, areas: ["Ingeniería"], courses: ["Álgebra"], universities: [],
      published: true, rank: 100,
    } });
    return db.studyGroup.create({ data: {
      campusId: campus, cycleId: campus, name: "Grupo " + name, shift: "Mañana", room: "Aula QA",
      days: [1], fromMin: 480, untilMin: 540, capacity: 10, roomCapacity: 10,
    } });
  }

  const localGroup = await createGroup(campusId, "Central QA");
  const remoteGroup = await createGroup(remoteCampusId, "Remoto QA");
  const remoteStudent = await account("estudiante-remoto", "ESTUDIANTE");
  async function enroll(user, group, state, expiresAt, payment) {
    return db.enrollment.create({ data: {
      userId: user.id, groupId: group.id, period: run, area: "Ingeniería", state,
      requestKey: randomUUID(), requestHash: "a".repeat(64), termsVersion: "v1",
      createdAt: new Date(now - 4 * day), expiresAt, payment: { create: payment },
    } });
  }
  const confirmed = await enroll(student, localGroup, "CONFIRMADA", new Date(now - day), {
    amount: 50, state: "PAGADO",
    cashDecisions: { create: { staffId: office.id, decision: "APROBADO", createdAt: new Date(now - 2 * day) } },
  });
  const expired = await enroll(student, localGroup, "RESERVADA", new Date(now - day), { amount: 50, state: "PENDIENTE" });
  const canceled = await enroll(student, localGroup, "RESERVADA", new Date(now + day), { amount: 50, state: "PENDIENTE" });
  const outside = await enroll(remoteStudent, remoteGroup, "RESERVADA", new Date(now + day), { amount: 50, state: "PENDIENTE" });

  const { data: past } = await call(200, "GET", enrollments + "?estado=VENCIDA", officeSession);
  assert.deepEqual(past.items.map(({ id }) => id), [expired.id]);
  await call(204, "POST", "/estudiante/matriculas/" + canceled.id + "/anulaciones", studentSession, {});
  const { data: result } = await call(200, "GET", enrollments + "?q=" + profile.dni, officeSession);
  assert.equal(result.total, 3);
  assert.ok(result.items.every(({ group }) => group.campus.id === campusId));
  const { data: byStudent } = await call(200, "GET", enrollments + "?estudiante=" + student.id, officeSession);
  assert.equal(byStudent.total, result.total);
  const { data: breakdown } = await call(200, "GET", enrollments + "/" + confirmed.id, officeSession);
  assert.equal(breakdown.state, "CONFIRMADA");
  assert.ok(breakdown.history.some(({ type, at }) => type === "PAGO_APROBADO" && at));
  const { data: cancellation } = await call(200, "GET", enrollments + "/" + canceled.id, officeSession);
  assert.ok(cancellation.history.some(({ type, at }) => type === "ANULADA" && at));
  await call(404, "GET", enrollments + "/" + outside.id, officeSession);
  await call(200, "GET", enrollments + "/" + outside.id, adminSession);
});
