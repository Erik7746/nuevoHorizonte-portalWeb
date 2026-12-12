import "dotenv/config";
import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { randomBytes } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import nodemailer from "nodemailer";
import { db } from "./db.js";
import {
  civilDate,
  emailAddress,
  fail,
  field,
  hash,
  isMinor,
  phoneNumber,
  profileFields,
} from "./validation.js";

const production = process.env.NODE_ENV === "production";
export const origin = new URL(process.env.WEB_ORIGIN || "http://localhost:5173")
  .origin;
const secret = process.env.JWT_SECRET;
if (!secret || secret.length < 32)
  throw new Error(
    "Configura JWT_SECRET con al menos 32 caracteres aleatorios.",
  );
if (production && (!origin.startsWith("https://") || !process.env.SMTP_URL))
  throw new Error("Producción requiere WEB_ORIGIN HTTPS y SMTP_URL.");
const transport =
  process.env.SMTP_URL && nodemailer.createTransport(process.env.SMTP_URL);
const cookie = {
  httpOnly: true,
  sameSite: "lax",
  secure: production,
  path: "/",
};
const hour = 3600000;
const policies = {
  email: {
    ttl: 24 * hour,
    path: "/verificar-correo",
    title: "Verifica tu correo",
  },
  invite: {
    ttl: 24 * hour,
    path: "/activar-cuenta",
    title: "Activa tu cuenta del equipo",
  },
  guardian: {
    ttl: 72 * hour,
    path: "/autorizar-apoderado",
    title: "Autorización del apoderado",
  },
  reset: {
    ttl: hour / 2,
    path: "/restablecer-contrasena",
    title: "Restablece tu contraseña",
  },
};

export function requestLimit(max, windowMs) {
  const counters = new Map();
  const timer = setInterval(() => {
    for (const [key, bucket] of counters)
      if (bucket.until <= Date.now()) counters.delete(key);
  }, windowMs);
  timer.unref();
  return (req, res, next) => {
    let bucket = counters.get(req.ip);
    if (!bucket || bucket.until <= Date.now()) {
      bucket = { count: 0, until: Date.now() + windowMs };
      counters.set(req.ip, bucket);
    }
    if (++bucket.count > max)
      return next(
        Object.assign(
          new Error("Demasiados intentos. Vuelve a intentarlo más tarde."),
          { status: 429 },
        ),
      );
    next();
  };
}
function passwordValue(value) {
  if (
    typeof value !== "string" ||
    value.length < 12 ||
    Buffer.byteLength(value) > 72
  )
    fail(
      422,
      "Usa al menos 12 caracteres y un máximo de 72 bytes en la contraseña.",
    );
  return value;
}
export async function deliver(user, purpose) {
  const token = randomBytes(32).toString("hex");
  const policy = policies[purpose];
  await db.$transaction(async (tx) => {
    await tx.$queryRaw`SELECT id FROM User WHERE id = ${user.id} FOR UPDATE`;
    if (
      purpose === "invite" &&
      !(await tx.user.findFirst({
        where: { id: user.id, enabled: true, verifiedAt: null },
      }))
    )
      fail(409, "La cuenta ya no admite invitaciones.");
    await tx.actionToken.deleteMany({ where: { userId: user.id, purpose } });
    await tx.actionToken.create({
      data: {
        purpose,
        userId: user.id,
        digest: hash(token),
        expires: new Date(Date.now() + policy.ttl),
      },
    });
  });
  const url = new URL(policy.path, origin);
  url.hash = new URLSearchParams({ token }).toString();
  const recipient = purpose === "guardian" ? user.guardianEmail : user.email;
  const text =
    policy.title +
    " para " +
    user.name +
    " " +
    user.surname +
    " en la Academia Nuevo Horizonte.\n\n" +
    url;
  if (transport) {
    await transport.sendMail({
      from: process.env.MAIL_FROM,
      to: recipient,
      subject: policy.title,
      text,
    });
  } else {
    await mkdir(".local/correo", { recursive: true, mode: 0o700 });
    await writeFile(
      ".local/correo/" + randomBytes(12).toString("hex") + ".txt",
      "Para: " + recipient + "\n" + text,
      { mode: 0o600 },
    );
  }
}
export async function authenticate(req, res, next) {
  const token = req.cookies.nh_session;
  let claims;
  try {
    claims = jwt.verify(token, secret, {
      algorithms: ["HS256"],
      issuer: "nuevo-horizonte",
    });
  } catch {
    fail(401, "Inicia sesión para continuar.");
  }
  const session = await db.session.findUnique({
    where: { id: claims.jti },
    include: { user: { select: { ...profileFields, enabled: true } } },
  });
  const now = Date.now();
  if (
    !session ||
    !session.user.enabled ||
    session.userId !== claims.sub ||
    +session.expires <= now ||
    +session.lastSeen + (session.remember ? 48 : 12) * hour <= now
  )
    fail(401, "Tu sesión ha vencido.");
  if (now - session.lastSeen > 60000)
    await db.session.updateMany({
      where: { id: session.id },
      data: { lastSeen: new Date() },
    });
  req.user = session.user;
  req.sessionId = session.id;
  res.set("Cache-Control", "no-store");
  next();
}
export function roles(...allowed) {
  return (req, res, next) => {
    if (!allowed.includes(req.user.role))
      fail(403, "Tu cuenta no tiene acceso a esta sección.");
    next();
  };
}
export const auth = express.Router();
auth.use((req, res, next) => {
  res.set("Cache-Control", "no-store");
  next();
});
auth.post("/registro", requestLimit(20, hour), async (req, res) => {
  const b = req.body;
  const email = emailAddress(b.email);
  const dni = field(b.dni, "DNI");
  if (!/^\d{8}$/.test(dni) || b.consent !== true)
    fail(422, "Verifica tu DNI y la aceptación de las condiciones.");
  const birthday = civilDate(b.birthday);
  const guardian = isMinor(birthday)
    ? {
        guardianEmail: emailAddress(b.guardianEmail),
        guardianName: field(b.guardianName, "apoderado"),
        guardianPhone: phoneNumber(b.guardianPhone),
        guardianRelation: field(b.guardianRelation, "vínculo"),
      }
    : {};
  if (guardian.guardianEmail === email)
    fail(422, "Usa el correo propio de tu apoderado.");
  const data = {
    name: field(b.name, "nombres"),
    surname: field(b.surname, "apellidos"),
    email,
    dni,
    birthday,
    phone: phoneNumber(b.phone),
    school: field(b.school, "colegio", { optional: true }),
    ...guardian,
    acceptedTerms: "v1",
    passwordHash: await bcrypt.hash(passwordValue(b.password), 12),
  };
  let user;
  try {
    user = await db.user.create({ data });
  } catch (err) {
    if (err.code !== "P2002") throw err;
  }
  if (user) {
    await deliver(user, "email");
    if (guardian.guardianEmail) await deliver(user, "guardian");
  }
  res
    .status(202)
    .json({
      message:
        "Revisa tu correo para activar la cuenta. Si ya tienes acceso, puedes iniciar sesión o recuperar tu contraseña.",
    });
});
for (const [path, purpose] of Object.entries({
  "reenviar-verificacion": "email",
  "recuperar-contrasena": "reset",
  "reenviar-autorizacion": "guardian",
})) {
  auth.post("/" + path, requestLimit(12, hour), async (req, res) => {
    const user = await db.user.findUnique({
      where: { email: emailAddress(req.body.email) },
    });
    if (
      user?.enabled &&
      ((purpose === "email" &&
        user.role === "ESTUDIANTE" &&
        !user.verifiedAt) ||
        (purpose === "reset" && user.verifiedAt) ||
        (purpose === "guardian" &&
          user.guardianEmail &&
          !user.guardianApprovedAt))
    )
      await deliver(user, purpose);
    res
      .status(202)
      .json({
        message: "Si corresponde, recibirás un enlace en el correo registrado.",
      });
  });
}
for (const [path, purpose] of Object.entries({
  "confirmar-correo": "email",
  "autorizar-apoderado": "guardian",
  "restablecer-contrasena": "reset",
  "activar-cuenta": "invite",
})) {
  auth.post("/" + path, requestLimit(35, hour), async (req, res) => {
    const digest = hash(field(req.body.token, "enlace"));
    const passwordHash = ["reset", "invite"].includes(purpose)
      ? await bcrypt.hash(passwordValue(req.body.password), 12)
      : null;
    await db.$transaction(async (tx) => {
      const entry = await tx.actionToken.findUnique({
        where: { digest },
        select: { userId: true },
      });
      if (!entry)
        fail(422, "El enlace venció o ya fue utilizado. Solicita uno nuevo.");
      const { userId } = entry;
      await tx.$queryRaw`SELECT id FROM User WHERE id = ${userId} FOR UPDATE`;
      const changed = await tx.actionToken.updateMany({
        where: { digest, purpose, expires: { gt: new Date() }, usedAt: null },
        data: { usedAt: new Date() },
      });
      if (!changed.count)
        fail(422, "El enlace venció o ya fue utilizado. Solicita uno nuevo.");
      const data =
        purpose === "invite"
          ? { passwordHash, verifiedAt: new Date() }
          : purpose === "reset"
            ? { passwordHash }
            : purpose === "email"
              ? { verifiedAt: new Date() }
              : { guardianApprovedAt: new Date() };
      await tx.user.update({ where: { id: userId }, data });
      if (purpose === "reset")
        await tx.session.deleteMany({ where: { userId } });
    });
    res.json({ message: "Los datos se actualizaron correctamente." });
  });
}
auth.post("/sesion", requestLimit(40, hour / 4), async (req, res) => {
  const identifier = field(req.body.identifier, "correo o DNI", {
    max: 254,
  }).toLowerCase();
  const user = await db.user.findFirst({
    where: {
      OR: [{ email: identifier }, { dni: identifier, role: "ESTUDIANTE" }],
    },
  });
  if (
    typeof req.body.password !== "string" ||
    !user?.enabled ||
    !(await bcrypt.compare(req.body.password, user.passwordHash))
  )
    fail(401, "Revisa tus credenciales de acceso.");
  if (!user.verifiedAt) fail(403, "Verifica tu correo antes de ingresar.");
  const remember = req.body.remember === true;
  const ttl = (remember ? 168 : 24) * hour;
  const session = await db.session.create({
    data: { userId: user.id, remember, expires: new Date(Date.now() + ttl) },
  });
  const token = jwt.sign({}, secret, {
    algorithm: "HS256",
    issuer: "nuevo-horizonte",
    subject: user.id,
    jwtid: session.id,
    expiresIn: ttl / 1000,
  });
  res.cookie("nh_session", token, {
    ...cookie,
    ...(remember ? { maxAge: ttl } : {}),
  });
  res.json({ id: user.id, role: user.role, name: user.name });
});
auth.get("/contexto", (req, res, next) => {
  if (!req.cookies.nh_session) return res.json(null);
  return authenticate(req, res, () => res.json({ role: req.user.role })).catch(
    (err) => {
      if (err.status === 401)
        return res.clearCookie("nh_session", cookie).json(null);
      next(err);
    },
  );
});
auth.get("/sesion", authenticate, (req, res) => res.json(req.user));
auth.delete("/sesion", authenticate, async (req, res) => {
  await db.session.deleteMany({ where: { id: req.sessionId } });
  res.clearCookie("nh_session", cookie).sendStatus(204);
});
