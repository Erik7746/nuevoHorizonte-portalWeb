import { test } from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { readdir, readFile, unlink } from "node:fs/promises";
import { db } from "../src/db.js";

// Ejecución explícita contra una base de desarrollo y un buzón local.
test(
  "registro, verificación, último cupo, idempotencia y liberación",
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
      await db.user.deleteMany({ where: { id: { in: ids } } });
      await db.studyGroup.delete({ where: { id: group.id } });
      await db.cycle.delete({ where: { slug } });
      for (const file of mails) await unlink(file);
      await db.$disconnect();
    });
    async function call(path, body, cookie, key) {
      return fetch(origin + "/api/v1" + path, {
        method: body ? "POST" : "GET",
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
      ids.push((await db.user.findUniqueOrThrow({ where: { email } })).id);
      assert.equal(
        (await call("/auth/sesion", { identifier: email, password })).status,
        403,
      );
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
      assert.equal(
        (await call("/auth/confirmar-correo", { token })).status,
        200,
      );
      assert.equal(
        (await call("/auth/confirmar-correo", { token })).status,
        422,
      );
      const login = await call("/auth/sesion", { identifier: dni, password });
      assert.equal(login.status, 200);
      cookies.push(login.headers.getSetCookie()[0].split(";")[0]);
    }
    assert.equal((await call("/gestion/panel", null, cookies[0])).status, 403);
    const body = {
      period: run,
      cycle: slug,
      area: "Ingenierías",
      groupId: group.id,
      fee: "50.00",
      accepted: true,
    };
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
    await db.enrollment.update({
      where: { id: nextId },
      data: { expiresAt: new Date(Date.now() - 1000) },
    });
    const history = await (
      await call("/estudiante/matriculas", null, cookies[1 - winner])
    ).json();
    assert.equal(history.find((r) => r.id === nextId).state, "VENCIDA");
    assert.equal(history.find((r) => r.id === nextId).payment.state, "VENCIDO");
  },
);
