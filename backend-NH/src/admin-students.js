import { randomBytes } from "node:crypto";
import { Router } from "express";
import bcrypt from "bcryptjs";
import {
  authenticate, deliver, hasAccountAccess, requestLimit, roles, studentAwaitingActivation, studentInvitePurpose,
} from "./auth.js";
import { db } from "./db.js";
import { civilDate, emailAddress, fail, field, isMinor, phoneNumber } from "./validation.js";

const pageSize = 25;
const campusProjection = { id: true, name: true };
const studentSummaryProjection = {
  id: true, role: true, name: true, surname: true, email: true, dni: true, phone: true,
  school: true, verifiedAt: true, enabled: true, createdAt: true,
  acceptedTerms: true, admissionCampusId: true,
  admissionCampus: { select: campusProjection },
};
const studentProjection = {
  ...studentSummaryProjection,
  birthday: true, guardianName: true, guardianRelation: true, guardianEmail: true,
  guardianPhone: true, guardianApprovedAt: true,
};
const revisionProjection = {
  id: true, reason: true, createdAt: true, after: true,
  actor: { select: { name: true, surname: true } },
};
const guardianFields = ["guardianName", "guardianRelation", "guardianEmail", "guardianPhone"];
const identityFields = new Set(["name", "surname", "dni", "email", "birthday", ...guardianFields]);

function cleanDni(value) {
  const dni = field(value, "DNI", { max: 8 });
  if (!/^\d{8}$/.test(dni)) fail(422, "El DNI debe tener ocho dígitos.");
  return dni;
}

function cleanBirthday(value) {
  if (typeof value !== "string") fail(422, "Revisa la fecha de nacimiento.");
  return civilDate(value);
}

function optionalContact(value, clean) {
  return value === "" || value === null || value === undefined ? null : clean(value);
}

const fields = {
  name: (value) => field(value, "nombres"),
  surname: (value) => field(value, "apellidos"),
  dni: cleanDni,
  email: emailAddress,
  phone: (value) => optionalContact(value, phoneNumber),
  birthday: cleanBirthday,
  school: (value) => field(value, "colegio", { optional: true }) || null,
  guardianName: (value) => field(value, "nombre del apoderado", { optional: true }) || null,
  guardianRelation: (value) => field(value, "vínculo del apoderado", { optional: true }) || null,
  guardianEmail: (value) => optionalContact(value, emailAddress),
  guardianPhone: (value) => optionalContact(value, phoneNumber),
};

function validateGuardian(student) {
  const present = guardianFields.map((key) => Boolean(student[key]));
  const minor = student.birthday && isMinor(student.birthday);
  if ((minor || present.some(Boolean)) && !present.every(Boolean))
    fail(422, "Completa el nombre, vínculo, correo y celular del apoderado.");
  if (student.guardianEmail && student.guardianEmail === student.email)
    fail(422, "Usa el correo propio del apoderado.");
}

function presentValue(value) {
  return value instanceof Date ? value.toISOString().slice(0, 10) : value;
}

function studentView(student) {
  const needsInvitation = Boolean(student.enabled && studentAwaitingActivation(student));
  const { birthday, role, acceptedTerms, admissionCampusId, ...data } = student;
  return {
    ...data, birthday: presentValue(birthday), editable: true, emailEditable: needsInvitation,
    needsInvitation, accessEnabled: student.enabled && hasAccountAccess(student),
  };
}

async function scope(client, user) {
  const global = user.role === "ADMINISTRADOR";
  const active = await client.campus.findMany({
    where: { active: true },
    orderBy: [{ main: "desc" }, { name: "asc" }, { id: "asc" }],
    select: { ...campusProjection, scopes: { where: { userId: user.id }, select: { userId: true } } },
  });
  const campuses = active.filter(({ scopes }) => global || scopes.length)
    .map(({ id, name }) => ({ id, name }));
  return { global, campuses, onlyCampusId: active.length === 1 ? active[0].id : null };
}

function affiliated(campusIds, onlyCampusId) {
  const clauses = [
    { admissionCampusId: { in: campusIds } },
    { reservations: { some: { group: { campusId: { in: campusIds } } } } },
  ];
  if (campusIds.includes(onlyCampusId))
    clauses.push({ admissionCampusId: null, reservations: { none: {} } });
  return { OR: clauses };
}

function studentWhere({ global, campuses, onlyCampusId }, campusId) {
  if (campusId && !campuses.some(({ id }) => id === campusId))
    fail(403, "La sede está fuera de tu ámbito.");
  const filter = !global || campusId
    ? affiliated(campusId ? [campusId] : campuses.map(({ id }) => id), onlyCampusId)
    : {};
  return { role: "ESTUDIANTE", ...filter };
}

function searchTerms(value) {
  const search = field(value, "búsqueda", { max: 120, optional: true });
  const terms = search.split(/\s+/).filter(Boolean).map((term) => term.replace(/[\\%_]/g, "\\$&"));
  return terms.map((term) => ({
    OR: ["name", "surname", "dni", "email", "phone"].map((key) => ({ [key]: { contains: term } })),
  }));
}

async function findStudent(client, id, actor, includeRevisions = false) {
  const where = studentWhere(await scope(client, actor));
  const select = includeRevisions ? {
    ...studentProjection,
    studentRevisions: { select: revisionProjection, orderBy: [{ createdAt: "desc" }, { id: "desc" }], take: 25 },
  } : studentProjection;
  const student = await client.user.findFirst({ where: { id, ...where }, select });
  if (!student) fail(404, "Estudiante no encontrado.");
  return student;
}

async function notify(student, purpose) {
  try {
    await deliver(student, purpose);
    return true;
  } catch (error) {
    if (!error.status || error.status >= 500)
      console.error("No se pudo enviar el enlace de estudiante", error.code || error.name);
    return false;
  }
}

function duplicate(error) {
  if (error.code === "P2002") fail(409, "Ya existe una cuenta con ese DNI o correo.");
  throw error;
}

export const adminStudents = Router();

adminStudents.use("/estudiantes", authenticate, roles("ADMINISTRADOR", "PERSONAL_ADMINISTRATIVO"));

adminStudents.get("/estudiantes", async (req, res) => {
  const rawPage = req.query.page ?? "1";
  if (typeof rawPage !== "string" || !/^[1-9]\d{0,5}$/.test(rawPage))
    fail(422, "Selecciona una página válida.");
  const campusId = field(req.query.campusId, "sede", { optional: true });
  const terms = searchTerms(req.query.q);
  const result = await db.$transaction(async (tx) => {
    const filters = await scope(tx, req.user);
    const where = { ...studentWhere(filters, campusId), AND: terms };
    const total = await tx.user.count({ where });
    const page = Math.min(Number(rawPage), Math.max(1, Math.ceil(total / pageSize)));
    const rows = await tx.user.findMany({
      where,
      select: studentSummaryProjection,
      orderBy: [{ surname: "asc" }, { name: "asc" }, { id: "asc" }],
      skip: (page - 1) * pageSize,
      take: pageSize,
    });
    return { students: rows.map(studentView), campuses: filters.campuses, page, pageSize, total };
  }, { isolationLevel: "RepeatableRead" });
  res.json(result);
});

adminStudents.get("/estudiantes/:id", async (req, res) => {
  const { studentRevisions, ...student } = await findStudent(db, req.params.id, req.user, true);
  const revisions = studentRevisions.map(({ after, ...revision }) => ({ ...revision, fields: Object.keys(after) }));
  res.json({ ...studentView(student), revisions });
});

adminStudents.post("/estudiantes", requestLimit(35, 3600000), async (req, res) => {
  const body = req.body ?? {};
  const admissionCampusId = field(body.campusId, "sede");
  const data = Object.fromEntries(Object.entries(fields).map(([key, clean]) => [key, clean(body[key])]));
  if (!data.phone) fail(422, "Ingresa el celular del estudiante.");
  validateGuardian(data);
  const passwordHash = await bcrypt.hash(randomBytes(32).toString("base64url"), 12);
  const student = await db.$transaction(async (tx) => {
    await tx.$queryRaw`SELECT id FROM Campus WHERE id = ${admissionCampusId} FOR UPDATE`;
    const { campuses } = await scope(tx, req.user);
    if (!campuses.some(({ id }) => id === admissionCampusId))
      fail(403, "La sede está fuera de tu ámbito.");
    return tx.user.create({
      data: { ...data, admissionCampusId, passwordHash, role: "ESTUDIANTE" },
      select: studentProjection,
    });
  }).catch(duplicate);
  const invitationSent = await notify(student, studentInvitePurpose);
  res.status(201).json({ ...studentView(student), invitationSent });
});

adminStudents.patch("/estudiantes/:id", async (req, res) => {
  const body = req.body ?? {};
  const changes = Object.fromEntries(Object.entries(fields)
    .filter(([key]) => Object.hasOwn(body, key))
    .map(([key, clean]) => [key, clean(body[key])]));
  const { student, invite, guardian } = await db.$transaction(async (tx) => {
    const id = req.params.id;
    await tx.$queryRaw`SELECT id FROM User WHERE id = ${id} FOR UPDATE`;
    const current = await findStudent(tx, id, req.user);
    const changeset = Object.entries(changes).filter(([key, value]) => presentValue(current[key]) !== presentValue(value));
    if (!changeset.length) return { student: current };
    const update = Object.fromEntries(changeset);
    const invite = Object.hasOwn(update, "email");
    if (invite && !(current.enabled && studentAwaitingActivation(current)))
      fail(409, "El correo de la cuenta se modifica mediante una verificación del titular.");
    const recheckGuardian = Object.hasOwn(update, "birthday") || guardianFields.some((key) => Object.hasOwn(update, key));
    const next = { ...current, ...update };
    if (recheckGuardian || invite) validateGuardian(next);
    const identity = changeset.filter(([key]) => identityFields.has(key));
    if (identity.length) {
      update.studentRevisions = { create: {
        actorId: req.user.id,
        reason: field(body.reason, "motivo de la rectificación", { max: 300 }),
        before: Object.fromEntries(identity.map(([key]) => [key, presentValue(current[key])])),
        after: Object.fromEntries(identity.map(([key, value]) => [key, presentValue(value)])),
      } };
    }
    if (recheckGuardian) {
      update.guardianApprovedAt = null;
      await tx.actionToken.deleteMany({ where: { userId: id, purpose: "guardian" } });
    }
    if (invite)
      await tx.actionToken.deleteMany({ where: { userId: id, purpose: studentInvitePurpose } });
    const student = await tx.user.update({ where: { id }, data: update, select: studentProjection });
    return {
      student, invite,
      guardian: Boolean(recheckGuardian && hasAccountAccess(student) && student.guardianEmail && isMinor(student.birthday)),
    };
  }).catch(duplicate);
  const result = studentView(student);
  if (invite) result.invitationSent = await notify(student, studentInvitePurpose);
  if (guardian) result.guardianInvitationSent = await notify(student, "guardian");
  res.json(result);
});

adminStudents.post("/estudiantes/:id/invitacion", requestLimit(20, 3600000), async (req, res) => {
  const student = await findStudent(db, req.params.id, req.user);
  if (!student.enabled || !studentAwaitingActivation(student))
    fail(409, "La cuenta ya no admite una invitación de activación.");
  res.json({ invitationSent: await notify(student, studentInvitePurpose) });
});
