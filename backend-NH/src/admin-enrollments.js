import { Router } from "express";
import { authenticate, roles } from "./auth.js";
import { db } from "./db.js";
import { fail, field } from "./validation.js";

export const adminEnrollments = Router();
adminEnrollments.use("/matriculas", authenticate, roles("ADMINISTRADOR", "PERSONAL_ADMINISTRATIVO"));

const pageSize = 25;
const enrollmentStates = ["RESERVADA", "CONFIRMADA", "VENCIDA", "ANULADA"];
const campusFields = { id: true, name: true };
const cycleFields = { slug: true, name: true };
const paymentFields = { amount: true, currency: true, state: true };
const itemFields = {
  id: true,
  period: true,
  area: true,
  career: true,
  university: true,
  state: true,
  createdAt: true,
  expiresAt: true,
  user: { select: { id: true, name: true, surname: true, dni: true, email: true, phone: true } },
  group: { select: {
    id: true,
    name: true,
    shift: true,
    campus: { select: campusFields },
    cycle: { select: cycleFields },
  } },
  payment: { select: paymentFields },
};

function campusScope(user) {
  return user.role === "ADMINISTRADOR"
    ? { active: true }
    : { active: true, scopes: { some: { userId: user.id } } };
}

function queryField(value, label, max) {
  return field(typeof value === "string" ? value.trim() : value, label, { max, optional: true });
}

function stateFilter(state, now) {
  if (!state) return {};
  if (!enrollmentStates.includes(state)) fail(422, "Selecciona un estado de matrícula válido.");
  if (state === "RESERVADA") return { state, expiresAt: { gt: now } };
  if (state === "VENCIDA") return { OR: [{ state }, { state: "RESERVADA", expiresAt: { lte: now } }] };
  return { state };
}

function searchTerms(value) {
  return value ? value.split(/\s+/).map((word) => {
    const contains = word.replace(/[\\%_]/g, "\\$&");
    return { OR: [
      { id: { contains } },
      { user: { OR: [{ dni: { contains } }, { name: { contains } }, { surname: { contains } }] } },
    ] };
  }) : [];
}

function summarize({ payment, ...entry }, now) {
  const state = entry.state === "RESERVADA" && entry.expiresAt <= now ? "VENCIDA" : entry.state;
  const receipt = payment && {
    amount: payment.amount,
    currency: payment.currency,
    state: state === "VENCIDA" && ["PENDIENTE", "RECHAZADO"].includes(payment.state) ? "VENCIDO" : payment.state,
  };
  return { ...entry, state, payment: receipt };
}

function historyFor(entry, state, cancelledAt) {
  const history = [{ type: "REGISTRO", label: "Registro de matrícula creado", at: entry.createdAt }];
  const decisions = entry.payment?.cashDecisions ?? [];
  for (const { decision, reason, createdAt, staff } of decisions) {
    const approved = decision === "APROBADO";
    history.push({
      type: approved ? "PAGO_APROBADO" : "PAGO_RECHAZADO",
      label: approved ? "Pago aprobado en caja y matrícula confirmada" : "Pago rechazado en caja",
      at: createdAt,
      actor: `${staff.name} ${staff.surname}`,
      ...(reason ? { detail: reason } : {}),
    });
  }
  if (state === "CONFIRMADA" && !decisions.some(({ decision }) => decision === "APROBADO")) {
    history.push({ type: "CONFIRMADA", label: "Matrícula confirmada", at: null });
  }
  if (state === "VENCIDA") history.push({ type: "VENCIDA", label: "Reserva vencida", at: entry.expiresAt });
  if (state === "ANULADA") history.push({ type: "ANULADA", label: "Reserva anulada", at: cancelledAt });
  return history;
}

adminEnrollments.get("/matriculas", async (req, res) => {
  const q = queryField(req.query.q, "búsqueda", 120);
  const campus = queryField(req.query.sede, "sede", 191);
  const cycle = queryField(req.query.ciclo, "ciclo", 191);
  const student = queryField(req.query.estudiante, "estudiante", 36);
  const state = queryField(req.query.estado, "estado", 20);
  const pageInput = req.query.page ?? "1";
  if (typeof pageInput !== "string" || !/^[1-9]\d*$/.test(pageInput) || !Number.isSafeInteger(Number(pageInput)))
    fail(422, "Selecciona una página válida.");
  const requestedPage = Number(pageInput);

  const now = new Date();
  const scope = campusScope(req.user);
  const where = {
    group: { campus: { ...scope, ...(campus ? { id: campus } : {}) }, ...(cycle ? { cycleId: cycle } : {}) },
    ...(student ? { userId: student } : {}),
    ...stateFilter(state, now),
    AND: searchTerms(q),
  };

  const result = await db.$transaction(async (tx) => {
    const total = await tx.enrollment.count({ where });
    const page = Math.min(requestedPage, Math.max(1, Math.ceil(total / pageSize)));
    const [entries, campuses, cycles] = await Promise.all([
      tx.enrollment.findMany({
        where,
        orderBy: [{ createdAt: "desc" }, { id: "desc" }],
        skip: (page - 1) * pageSize,
        take: pageSize,
        select: itemFields,
      }),
      tx.campus.findMany({ where: scope, orderBy: [{ name: "asc" }, { id: "asc" }], select: campusFields }),
      tx.cycle.findMany({
        where: { groups: { some: { campus: scope } } },
        orderBy: [{ name: "asc" }, { slug: "asc" }],
        select: cycleFields,
      }),
    ]);
    return { items: entries.map((entry) => summarize(entry, now)), total, page, pageSize, campuses, cycles };
  }, { isolationLevel: "RepeatableRead" });
  res.json(result);
});

adminEnrollments.get("/matriculas/:id", async (req, res) => {
  const id = field(req.params.id, "código de matrícula", { max: 36 });
  const row = await db.enrollment.findFirst({
    where: { id, group: { campus: campusScope(req.user) } },
    select: {
      ...itemFields,
      cancelledAt: true,
      payment: { select: {
        ...paymentFields,
        cashDecisions: {
          orderBy: [{ createdAt: "asc" }, { id: "asc" }],
          select: { decision: true, reason: true, createdAt: true, staff: { select: { name: true, surname: true } } },
        },
      } },
    },
  });
  if (!row) fail(404, "Matrícula no encontrada.");

  const { cancelledAt, ...entry } = row;
  const summary = summarize(entry, new Date());
  res.json({ ...summary, history: historyFor(entry, summary.state, cancelledAt) });
});
