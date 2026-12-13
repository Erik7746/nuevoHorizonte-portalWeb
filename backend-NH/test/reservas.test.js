import { test } from "node:test";
import assert from "node:assert/strict";
import bcrypt from "bcryptjs";
import { randomUUID } from "node:crypto";
import { readdir, readFile, unlink } from "node:fs/promises";
import { db } from "../src/db.js";

// Ejecución explícita contra una base de desarrollo y un buzón local.
test(
  "registro, borrador, último cupo y resolución de pagos en caja",
  { skip: process.env.TEST_PORTAL !== "1" },
  async (t) => {
    assert.notEqual(process.env.NODE_ENV, "production");
    assert.equal(Boolean(process.env.SMTP_URL), false);
    const origin = process.env.WEB_ORIGIN;
    const run = randomUUID();
    const slug = "qa-" + run;
    const ids = [];
    const mails = [];
    const now = Date.now();
    const group = await db.studyGroup.create({
      data: {
        cycle: {
          create: {
            slug,
            name: "Prueba de cupo",
            period: run,
            summary: "Prueba de integración",
            weeks: 1,
            start: new Date(now + 86400000),
            end: new Date(now + 7 * 86400000),
            opens: new Date(now - 86400000),
            closes: new Date(now + 86400000),
            tuition: 100,
            priceUnit: "ciclo completo",
            fee: 50,
            areas: ["Ingenierías"],
            courses: ["Álgebra"],
            universities: [],
            published: true,
            rank: 90,
          },
        },
        campus: { connect: { id: "central" } },
        name: "Prueba",
        shift: "Mañana",
        room: "QA",
        days: [1, 2, 3, 4, 5],
        fromMin: 480,
        untilMin: 540,
        capacity: 1,
        roomCapacity: 1,
      },
    });
    t.after(async () => {
      const where = { groupId: group.id };
      await db.payment.deleteMany({ where: { enrollment: where } });
      await db.enrollment.deleteMany({ where });
      await db.draft.deleteMany({ where: { userId: { in: ids } } });
      await db.staffScope.deleteMany({ where: { userId: { in: ids } } });
      await db.user.deleteMany({ where: { id: { in: ids } } });
      await db.studyGroup.delete({ where: { id: group.id } });
      await db.cycle.delete({ where: { slug } });
      for (const file of mails) await unlink(file);
      await db.$disconnect();
    });
    async function call(path, body, cookie, key, method = body ? "POST" : "GET") {
      return fetch(origin + "/api/v1" + path, {
        method,
        headers: {
          "Content-Type": "application/json",
          "X-Portal-Request": "web",
          ...(cookie ? { Cookie: cookie } : {}),
          ...(key ? { "Idempotency-Key": key } : {}),
        },
        body: body && JSON.stringify(body),
      });
    }
    const cookies = [];
    const config = await call("/auth/configuracion");
    assert.equal(config.status, 200);
    const { studentEmailVerificationRequired } = await config.json();
    for (let i = 0; i < 2; i++) {
      const email = "qa-" + run + "-" + i + "@example.test";
      const dni = String(10000000 + Math.floor(Math.random() * 89999999));
      const password = randomUUID();
      const reg = await call("/auth/registro", {
        name: "Prueba",
        surname: "QA",
        email,
        dni,
        password,
        birthday: "2001-08-10",
        phone: "999888777",
        school: "Colegio QA",
        consent: true,
      });
      assert.equal(reg.status, 202);
      const user = await db.user.findUniqueOrThrow({ where: { email } });
      ids.push(user.id);
      assert.equal(user.verifiedAt, null);
      if (studentEmailVerificationRequired) {
        assert.equal((await call("/auth/sesion", { identifier: email, password })).status, 403);
        let token;
        for (const name of await readdir(".local/correo")) {
          const file = ".local/correo/" + name;
          const content = await readFile(file, "utf8");
          if (content.startsWith("Para: " + email + "\n")) {
            token = content.match(/#token=([a-f0-9]+)/)[1];
            mails.push(file);
            break;
          }
        }
        assert.ok(token);
        assert.equal((await call("/auth/confirmar-correo", { token })).status, 200);
        assert.equal((await call("/auth/confirmar-correo", { token })).status, 422);
      } else {
        assert.equal((await call("/auth/reenviar-verificacion", { email })).status, 202);
        assert.equal(await db.actionToken.count({ where: { userId: user.id, purpose: "email" } }), 0);
      }
      const login = await call("/auth/sesion", { identifier: dni, password });
      assert.equal(login.status, 200);
      cookies.push(login.headers.getSetCookie()[0].split(";")[0]);
    }
    assert.equal((await call("/gestion/panel", null, cookies[0])).status, 403);
    const draftPath = "/estudiante/matricula/borrador";
    const draftsPath = "/estudiante/matricula/borradores";
    const draft = {
      period: run,
      cycle: slug,
      area: "Ingenierías",
      groupId: group.id,
      career: "Ingeniería",
      university: "UNA Puno",
    };
    const empty = await call(draftsPath, null, cookies[0]);
    assert.equal(empty.status, 200);
    assert.deepEqual(await empty.json(), []);
    const legacy = await call(draftPath, draft, cookies[0], undefined, "PUT");
    assert.equal(legacy.status, 200);
    assert.deepEqual(await legacy.json(), draft);
    assert.deepEqual(await (await call(draftsPath, null, cookies[0])).json(), [
      draft,
    ]);
    assert.deepEqual(await (await call(draftsPath, null, cookies[1])).json(), []);
    const continued = { ...draft, step: 2 };
    const saved = await call(draftPath, continued, cookies[0], undefined, "PUT");
    assert.equal(saved.status, 200);
    assert.deepEqual(
      await (await call(draftPath + "?periodoId=" + run, null, cookies[0])).json(),
      continued,
    );
    assert.deepEqual(await (await call(draftsPath, null, cookies[0])).json(), [
      continued,
    ]);
    const body = { ...draft, fee: "50.00", accepted: true };
    const keys = [randomUUID(), randomUUID()];
    const results = await Promise.all(
      cookies.map((c, i) => call("/estudiante/matriculas", body, c, keys[i])),
    );
    assert.deepEqual(results.map((r) => r.status).sort(), [201, 409]);
    const winner = results.findIndex((r) => r.status === 201);
    const id = (await results[winner].json()).id;
    const repeat = await call(
      "/estudiante/matriculas",
      body,
      cookies[winner],
      keys[winner],
    );
    assert.equal((await repeat.json()).id, id);
    const occupied = await (await call("/publico/ciclos/" + slug)).json();
    assert.equal(occupied.available, 0);
    assert.equal(
      (
        await call(
          "/estudiante/matriculas/" + id + "/anulaciones",
          {},
          cookies[1 - winner],
        )
      ).status,
      409,
    );
    assert.equal(
      (
        await call(
          "/estudiante/matriculas/" + id + "/anulaciones",
          {},
          cookies[winner],
        )
      ).status,
      204,
    );
    assert.equal(
      (await (await call("/publico/ciclos/" + slug)).json()).available,
      1,
    );
    const next = await call(
      "/estudiante/matriculas",
      body,
      cookies[1 - winner],
      randomUUID(),
    );
    assert.equal(next.status, 201);
    const nextId = (await next.json()).id;
    const student = cookies[1 - winner];
    const cashPath = "/gestion/caja/reservas";
    const decisionPath = cashPath + "/" + nextId + "/decision";
    const staffCookies = [];
    const password = randomUUID();
    const passwordHash = await bcrypt.hash(password, 12);
    for (const campusId of ["central", "juliaca"]) {
      const email = `caja-${run}-${campusId}@example.test`;
      const staff = await db.user.create({
        data: {
          email,
          name: "Caja",
          surname: "QA",
          role: "PERSONAL_ADMINISTRATIVO",
          verifiedAt: new Date(),
          passwordHash,
          scopes: { create: { campusId } },
        },
      });
      ids.push(staff.id);
      const login = await call("/auth/sesion", { identifier: email, password });
      assert.equal(login.status, 200);
      staffCookies.push(login.headers.getSetCookie()[0].split(";")[0]);
    }
    const [cashier, otherCampus] = staffCookies;
    const groupPath = `/gestion/grupos/${group.id}/estudiantes`;
    assert.equal((await call(groupPath)).status, 401);
    assert.equal((await call(groupPath, null, student)).status, 403);
    assert.equal((await call(groupPath, null, otherCampus)).status, 404);
    const roster = await call(groupPath, null, cashier);
    assert.equal(roster.status, 200);
    assert.equal(roster.headers.get("Cache-Control"), "no-store");
    const [currentStudent, ...otherEntries] = await roster.json();
    assert.equal(otherEntries.length, 0);
    assert.equal(currentStudent.id, nextId);
    assert.equal(currentStudent.state, "RESERVADA");
    assert.equal(currentStudent.payment.state, "PENDIENTE");
    assert.deepEqual(Object.keys(currentStudent.user).sort(), ["dni", "email", "name", "phone", "surname"]);
    const approve = { decision: "APROBADO", amount: "50,00" };
    const reject = { decision: "RECHAZADO", reason: "Se recibió un importe incompleto." };
    assert.equal((await call(cashPath, null, student)).status, 403);
    assert.equal((await call(decisionPath, approve, student)).status, 403);
    assert.equal((await call(decisionPath, approve, otherCampus)).status, 404);
    assert.ok(!(await (await call(cashPath, null, otherCampus)).json()).some((r) => r.id === nextId));
    const listed = await (await call(cashPath, null, cashier)).json();
    assert.equal(listed.find((r) => r.id === nextId).payment.state, "PENDIENTE");
    assert.equal((await call(decisionPath, { ...approve, amount: "49.50" }, cashier)).status, 422);
    assert.equal((await call(decisionPath, { decision: "RECHAZADO" }, cashier)).status, 422);
    assert.equal((await call(decisionPath, reject, cashier)).status, 204);
    assert.equal((await call(decisionPath, reject, cashier)).status, 409);
    const rejected = await (await call("/estudiante/matriculas", null, student)).json();
    const rejectedReservation = rejected.find((r) => r.id === nextId);
    assert.equal(rejectedReservation.state, "RESERVADA");
    assert.equal(rejectedReservation.payment.state, "RECHAZADO");
    assert.equal(rejectedReservation.payment.cashDecisions[0].reason, reject.reason);
    assert.equal((await (await call("/publico/ciclos/" + slug)).json()).available, 0);

    await db.enrollment.update({
      where: { id: nextId },
      data: { expiresAt: new Date(Date.now() - 1000) },
    });
    assert.deepEqual(await (await call(groupPath, null, cashier)).json(), []);
    assert.equal((await call(decisionPath, approve, cashier)).status, 409);
    const expired = await (await call(cashPath, null, cashier)).json();
    assert.equal(expired.find((r) => r.id === nextId).state, "VENCIDA");
    const history = await (
      await call("/estudiante/matriculas", null, cookies[1 - winner])
    ).json();
    assert.equal(history.find((r) => r.id === nextId).state, "VENCIDA");
    assert.equal(history.find((r) => r.id === nextId).payment.state, "VENCIDO");

    const fresh = await call("/estudiante/matriculas", body, student, randomUUID());
    assert.equal(fresh.status, 201);
    const { id: freshId } = await fresh.json();
    const freshDecision = cashPath + "/" + freshId + "/decision";
    assert.equal((await call(freshDecision, reject, cashier)).status, 204);
    const approvals = await Promise.all([
      call(freshDecision, approve, cashier),
      call(freshDecision, approve, cashier),
    ]);
    assert.deepEqual(approvals.map((r) => r.status), [204, 204]);
    const confirmed = await (await call("/estudiante/matriculas", null, student)).json();
    assert.equal(confirmed.find((r) => r.id === freshId).state, "CONFIRMADA");
    assert.equal(confirmed.find((r) => r.id === freshId).payment.state, "PAGADO");
    const confirmedRoster = await (await call(groupPath, null, cashier)).json();
    assert.equal(confirmedRoster.length, 1);
    assert.equal(confirmedRoster[0].id, freshId);
    assert.equal(confirmedRoster[0].state, "CONFIRMADA");
    assert.equal(confirmedRoster[0].payment.state, "PAGADO");
    const decisions = await db.cashPaymentDecision.findMany({
      where: { payment: { enrollmentId: freshId } },
      orderBy: { id: "asc" },
      select: { decision: true, staffId: true },
    });
    assert.deepEqual(decisions, [
      { decision: "RECHAZADO", staffId: ids[2] },
      { decision: "APROBADO", staffId: ids[2] },
    ]);
    assert.equal((await call(freshDecision, reject, cashier)).status, 409);
    assert.equal((await call(`/estudiante/matriculas/${freshId}/anulaciones`, {}, student)).status, 409);
    assert.equal((await (await call("/publico/ciclos/" + slug)).json()).available, 0);
  },
);
