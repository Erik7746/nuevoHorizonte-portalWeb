import { Router } from "express";
import { randomBytes } from "node:crypto";
import bcrypt from "bcryptjs";
import { db } from "./db.js";
import { authenticate, deliver, roles } from "./auth.js";
import { emailAddress, fail, field } from "./validation.js";

const scopeRoles = ["PERSONAL_ADMINISTRATIVO", "COORDINADOR_ACADEMICO"];
const internalRoles = ["ADMINISTRADOR", "DOCENTE", ...scopeRoles];
export async function createStaffAccount({
  email,
  name,
  surname,
  role,
  campusIds = [],
  id,
}) {
  if (!internalRoles.includes(role)) fail(422, "Selecciona un rol interno.");
  if (!Array.isArray(campusIds) || campusIds.some((c) => typeof c !== "string"))
    fail(422, "Revisa las sedes.");
  const campuses = [...new Set(campusIds)];
  if (scopeRoles.includes(role) !== Boolean(campuses.length))
    fail(
      422,
      "Personal administrativo y Coordinación requieren sedes asignadas. Los demás roles usan su propio ámbito.",
    );
  if (
    campuses.length &&
    (await db.campus.count({ where: { id: { in: campuses }, active: true } })) !==
      campuses.length
  )
    fail(422, "Alguna sede ya no está disponible.");
  const data = {
    id,
    email: emailAddress(email),
    name: field(name, "nombres"),
    surname: field(surname, "apellidos"),
    role,
    passwordHash: await bcrypt.hash(randomBytes(32).toString("hex"), 12),
    scopes: { create: campuses.map((campusId) => ({ campusId })) },
  };
  try {
    return await db.user.create({ data });
  } catch (err) {
    if (err.code === "P2002")
      fail(409, "Ya existe una cuenta con estos datos.");
    throw err;
  }
}
export const staff = Router();
// Las demás rutas de gestión tienen sus propios permisos por rol y por sede.
staff.use(["/usuarios", "/invitaciones"], authenticate, roles("ADMINISTRADOR"));
staff.get("/usuarios", async (req, res) => {
  const users = await db.user.findMany({
    where: { role: { in: internalRoles } },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      email: true,
      name: true,
      surname: true,
      role: true,
      verifiedAt: true,
      scopes: { select: { campus: { select: { name: true } } } },
      tokens: {
        where: { purpose: "invite", usedAt: null, expires: { gt: new Date() } },
        select: { expires: true },
        take: 1,
      },
    },
  });
  res.json(
    users.map(({ tokens, ...u }) => ({
      ...u,
      inviteExpires: tokens[0]?.expires ?? null,
    })),
  );
});
staff.post("/invitaciones", async (req, res) => {
  const { email, name, surname, role, campusIds } = req.body;
  const user = await createStaffAccount({
    email,
    name,
    surname,
    role,
    campusIds,
  });
  await deliver(user, "invite");
  res.status(201).json({ id: user.id });
});
staff.post("/invitaciones/:id/reenviar", async (req, res) => {
  const user = await db.user.findFirst({
    where: {
      id: req.params.id,
      role: { in: internalRoles },
      verifiedAt: null,
      enabled: true,
    },
  });
  if (!user) fail(409, "La cuenta ya está activa o no admite invitaciones.");
  await deliver(user, "invite");
  res.sendStatus(204);
});
staff.post("/invitaciones/:id/revocar", async (req, res) => {
  const revoked = await db.actionToken.updateMany({
    where: {
      userId: req.params.id,
      purpose: "invite",
      usedAt: null,
      expires: { gt: new Date() },
    },
    data: { usedAt: new Date() },
  });
  if (!revoked.count) fail(409, "Ya no existe una invitación vigente.");
  res.sendStatus(204);
});
