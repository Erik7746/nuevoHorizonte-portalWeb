import { test } from "node:test";
import assert from "node:assert/strict";
import bcrypt from "bcryptjs";
import { randomUUID } from "node:crypto";
import { readdir, readFile, unlink } from "node:fs/promises";
import { db } from "../src/db.js";

test(
  "las invitaciones del equipo y sus permisos respetan el rol y la sede",
  { skip: process.env.TEST_PORTAL !== "1" },
  async (t) => {
    assert.notEqual(process.env.NODE_ENV, "production");
    assert.equal(Boolean(process.env.SMTP_URL), false);
    const run = randomUUID(),
      password = randomUUID(),
      ids = [],
      files = new Set();
    const address = (role) =>
      "equipo-" + run + "-" + role.toLowerCase() + "@example.test";
    t.after(async () => {
      await db.staffScope.deleteMany({ where: { userId: { in: ids } } });
      await db.user.deleteMany({ where: { id: { in: ids } } });
      for (const file of files) await unlink(file);
      await db.$disconnect();
    });
    async function call(path, body, cookie) {
      return fetch(process.env.WEB_ORIGIN + "/api/v1" + path, {
        method: body ? "POST" : "GET",
        headers: {
          "X-Portal-Request": "web",
          "Content-Type": "application/json",
          ...(cookie ? { Cookie: cookie } : {}),
        },
        body: body && JSON.stringify(body),
      });
    }
    async function cookieFor(email) {
      const login = await call("/auth/sesion", { identifier: email, password });
      assert.equal(login.status, 200);
      return login.headers.getSetCookie()[0].split(";")[0];
    }
    async function invitation(email) {
      for (const name of await readdir(".local/correo")) {
        const file = ".local/correo/" + name;
        if (files.has(file)) continue;
        const content = await readFile(file, "utf8");
        if (!content.startsWith("Para: " + email + "\n")) continue;
        files.add(file);
        return content.match(/activar-cuenta#token=([a-f0-9]+)/)[1];
      }
      assert.fail("Falta el correo de invitación.");
    }
    const administrator = await db.user.create({
      data: {
        name: "QA",
        surname: "Admin",
        role: "ADMINISTRADOR",
        email: address("admin"),
        passwordHash: await bcrypt.hash(password, 12),
        verifiedAt: new Date(),
      },
    });
    ids.push(administrator.id);
    const admin = await cookieFor(administrator.email);
    assert.equal((await call("/gestion/usuarios", null, admin)).status, 200);
    for (const role of [
      "PERSONAL_ADMINISTRATIVO",
      "COORDINADOR_ACADEMICO",
      "DOCENTE",
    ]) {
      const email = address(role);
      const campusIds = role === "DOCENTE" ? [] : ["central"];
      const invite = await call(
        "/gestion/invitaciones",
        { email, name: "QA", surname: "Equipo", role, campusIds },
        admin,
      );
      assert.equal(invite.status, 201);
      const { id } = await invite.json();
      ids.push(id);
      const old = await invitation(email);
      const path = "/gestion/invitaciones/" + id;
      assert.equal((await call(path + "/revocar", {}, admin)).status, 204);
      assert.equal(
        (await call("/auth/activar-cuenta", { token: old, password })).status,
        422,
      );
      assert.equal((await call(path + "/reenviar", {}, admin)).status, 204);
      const token = await invitation(email);
      assert.equal(
        (await call("/auth/activar-cuenta", { token, password })).status,
        200,
      );
      assert.equal(
        (await call("/auth/activar-cuenta", { token, password })).status,
        422,
      );
      const cookie = await cookieFor(email);
      assert.equal((await call("/gestion/usuarios", null, cookie)).status, 403);
      const panel = await call("/gestion/panel", null, cookie);
      if (role === "DOCENTE") {
        assert.equal(panel.status, 403);
        const agenda = await call("/docente/agenda", null, cookie);
        assert.equal(agenda.status, 200);
        assert.deepEqual(await agenda.json(), []);
      } else {
        assert.equal(panel.status, 200);
        const { groups, inquiries } = await panel.json();
        assert.ok(groups.length > 0);
        assert.ok(groups.every((g) => g.campusId === "central"));
        if (role === "COORDINADOR_ACADEMICO") assert.deepEqual(inquiries, []);
        else assert.ok(inquiries.every((i) => i.campusId === "central"));
        assert.equal((await call("/docente/agenda", null, cookie)).status, 403);
      }
    }
  },
);
