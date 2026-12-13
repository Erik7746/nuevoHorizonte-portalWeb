import { Router } from "express";
import { db } from "./db.js";
import { authenticate, hasAccountAccess, requestLimit, roles } from "./auth.js";
import { groupSchedules, schedulesOverlap } from "./scheduling.js";
import {
  emailAddress,
  fail,
  field,
  hash,
  isMinor,
  phoneNumber,
} from "./validation.js";

export const portal = Router();
const dayMs = 86400000;
const occupancy = (now) => ({
  OR: [{ state: "CONFIRMADA" }, { state: "RESERVADA", expiresAt: { gt: now } }],
});
const capacity = (group) => Math.min(group.capacity, group.roomCapacity);
const activeCampus = { active: true };
const activeGroup = { campus: activeCampus };
const visibleSchedules = {
  orderBy: [{ fromMin: "asc" }, { id: "asc" }],
  select: {
    id: true,
    days: true,
    fromMin: true,
    untilMin: true,
    course: { select: { name: true } },
    room: { select: { name: true } },
  },
};
async function cycles(where = {}) {
  const now = new Date();
  const todayInLima = new Date(now.getTime() - 5 * 3600000);
  todayInLima.setUTCHours(0, 0, 0, 0);
  const items = await db.cycle.findMany({
    where: { published: true, end: { gte: todayInLima }, groups: { some: activeGroup }, ...where },
    orderBy: { rank: "asc" },
    include: {
      groups: {
        where: activeGroup,
        include: {
          campus: true,
          schedules: visibleSchedules,
          _count: { select: { reservations: { where: occupancy(now) } } },
        },
        orderBy: { id: "asc" },
      },
    },
  });
  return items.map((cycle) => {
    const groups = cycle.groups.map(({ _count, teacherId, ...g }) => ({
      ...g,
      capacity: capacity(g),
      available: Math.max(0, capacity(g) - _count.reservations),
    }));
    const available = groups.reduce((n, g) => n + g.available, 0);
    const status =
      now < cycle.opens
        ? "Próximamente"
        : now >= cycle.closes
          ? "Matrícula cerrada"
          : available
            ? "Matrícula abierta"
            : "Agotado";
    return { ...cycle, groups, available, status };
  });
}
portal.get("/publico/inicio", async (req, res) =>
  res.json({
    cycles: await cycles(),
    campuses: await db.campus.findMany({ where: activeCampus, orderBy: { main: "desc" } }),
  }),
);
portal.get("/publico/ciclos", async (req, res) => res.json(await cycles()));
portal.get("/publico/ciclos/:slug", async (req, res) => {
  const [cycle] = await cycles({ slug: req.params.slug });
  if (!cycle) fail(404, "Ciclo no encontrado.");
  res.json(cycle);
});
portal.get("/publico/sedes", async (req, res) =>
  res.json(await db.campus.findMany({ where: activeCampus, orderBy: { main: "desc" } })),
);
portal.post(
  "/publico/consultas",
  requestLimit(20, 3600000),
  async (req, res) => {
    const b = req.body;
    const campus = await db.campus.findFirst({
      where: { ...activeCampus, ...(b.campusId ? { id: field(b.campusId, "sede") } : { main: true }) },
    });
    if (!campus || b.consent !== true)
      fail(422, "Revisa la sede y la autorización de contacto.");
    if (
      b.cycle &&
      !(await db.cycle.findFirst({
        where: { slug: field(b.cycle, "ciclo"), published: true, groups: { some: activeGroup } },
      }))
    )
      fail(422, "Ciclo no disponible.");
    const inquiry = await db.inquiry.create({
      data: {
        name: field(b.name, "nombres"),
        phone: phoneNumber(b.phone),
        email: emailAddress(b.email),
        message: field(b.message, "mensaje", { max: 2000 }),
        campusId: campus.id,
        cycle: b.cycle || null,
      },
    });
    res.status(201).json({ reference: inquiry.id });
  },
);

const unpaidStates = ["PENDIENTE", "RECHAZADO"];
async function expire(tx, userId, now) {
  const where = { userId, state: "RESERVADA", expiresAt: { lte: now } };
  await tx.payment.updateMany({
    where: { state: { in: unpaidStates }, enrollment: where },
    data: { state: "VENCIDO" },
  });
  await tx.enrollment.updateMany({
    where,
    data: { state: "VENCIDA", activePeriod: null },
  });
}
const enrollmentDetails = {
  group: { include: { campus: true, cycle: true, schedules: visibleSchedules } },
  payment: {
    include: {
      cashDecisions: {
        orderBy: { id: "desc" },
        take: 1,
        select: { decision: true, reason: true, createdAt: true },
      },
    },
  },
};
portal.use("/estudiante", authenticate, roles("ESTUDIANTE"));
portal.get("/estudiante/matriculas", async (req, res) => {
  const result = await db.$transaction(async (tx) => {
    await tx.$queryRaw`SELECT id FROM User WHERE id = ${req.user.id} FOR UPDATE`;
    await expire(tx, req.user.id, new Date());
    return tx.enrollment.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: "desc" },
      include: enrollmentDetails,
    });
  });
  res.json(result);
});
portal.patch("/estudiante/perfil", async (req, res) => {
  const school = field(req.body.school, "colegio");
  await db.user.update({ where: { id: req.user.id }, data: { school } });
  res.json({ school });
});
function readChoice(b) {
  return {
    period: field(b.period, "periodo"),
    cycle: field(b.cycle, "ciclo"),
    area: field(b.area, "área"),
    groupId: Number(b.groupId),
    career: field(b.career, "carrera", { optional: true }),
    university: field(b.university, "universidad", { optional: true }),
  };
}
portal.get("/estudiante/matricula/borrador", async (req, res) => {
  const period = field(req.query.periodoId, "periodo");
  res.json(
    (
      await db.draft.findUnique({
        where: { userId_period: { userId: req.user.id, period } },
      })
    )?.choice || null,
  );
});
portal.get("/estudiante/matricula/borradores", async (req, res) => {
  const drafts = await db.draft.findMany({
    where: { userId: req.user.id },
    select: { choice: true },
  });
  res.json(drafts.map(({ choice }) => choice));
});
portal.put("/estudiante/matricula/borrador", async (req, res) => {
  const choice = readChoice(req.body);
  const { step } = req.body;
  if (!Number.isSafeInteger(choice.groupId) || choice.groupId < 0)
    fail(422, "Grupo no válido.");
  if (step !== undefined && step !== 2 && step !== 3)
    fail(422, "Paso de matrícula no válido.");
  const period = choice.period,
    userId = req.user.id;
  const cycle = await db.cycle.findFirst({
    where: { slug: choice.cycle, published: true, period, groups: { some: activeGroup } },
    include: { groups: { where: activeGroup } },
  });
  if (
    !cycle ||
    !cycle.areas.includes(choice.area) ||
    (choice.groupId && !cycle.groups.some((g) => g.id === choice.groupId))
  )
    fail(422, "Revisa tu selección.");
  const draft = step === undefined ? choice : { ...choice, step };
  await db.draft.upsert({
    where: { userId_period: { userId, period } },
    update: { choice: draft },
    create: { userId, period, choice: draft },
  });
  res.json(draft);
});
function overlaps(a, b) {
  return groupSchedules(a).some((first) =>
    groupSchedules(b).some((second) => schedulesOverlap(first, a.cycle, second, b.cycle)),
  );
}
portal.post("/estudiante/matriculas", async (req, res) => {
  const requestKey = field(
    req.get("Idempotency-Key"),
    "referencia de la reserva",
    { max: 80 },
  );
  const choice = readChoice(req.body);
  const fee = field(req.body.fee, "importe");
  if (
    !Number.isSafeInteger(choice.groupId) ||
    choice.groupId <= 0 ||
    req.body.accepted !== true
  )
    fail(422, "Selecciona un grupo y acepta las condiciones.");
  const userId = req.user.id,
    requestHash = hash(JSON.stringify({ ...choice, fee }));
  const enrollment = await db.$transaction(
    async (tx) => {
      await tx.$queryRaw`SELECT id FROM User WHERE id = ${userId} FOR UPDATE`;
      const now = new Date();
      await expire(tx, userId, now);
      const previous = await tx.enrollment.findUnique({
        where: { userId_requestKey: { userId, requestKey } },
        include: enrollmentDetails,
      });
      if (previous) {
        if (previous.requestHash !== requestHash)
          fail(409, "La referencia ya se utilizó con otra selección.");
        return previous;
      }
      const student = await tx.user.findUnique({ where: { id: userId } });
      if (
        !student.school ||
        !hasAccountAccess(student) ||
        (isMinor(student.birthday) && !student.guardianApprovedAt)
      )
        fail(422, "Completa tu colegio y las verificaciones de tu perfil.");
      await tx.$queryRaw`SELECT id FROM StudyGroup WHERE id = ${choice.groupId} FOR UPDATE`;
      const group = await tx.studyGroup.findUnique({
        where: { id: choice.groupId },
        include: { cycle: true, schedules: true, campus: { select: { active: true } } },
      });
      const c = group?.cycle;
      if (
        !c?.published ||
        !group.campus.active ||
        c.period !== choice.period ||
        c.slug !== choice.cycle ||
        !c.areas.includes(choice.area) ||
        now < c.opens ||
        now >= c.closes
      )
        fail(409, "La oferta seleccionada ya no admite reservas.");
      if (c.fee.toFixed(2) !== fee)
        fail(409, "El precio cambió. Revisa la oferta antes de reservar.");
      const current = await tx.enrollment.findMany({
        where: { userId, ...occupancy(now) },
        include: { group: { include: { cycle: true, schedules: true } } },
      });
      if (current.some((e) => e.period === c.period))
        fail(409, "Ya tienes una matrícula vigente en este periodo.");
      if (current.some((e) => overlaps(group, e.group)))
        fail(409, "El horario coincide con otra matrícula vigente.");
      const used = await tx.enrollment.count({
        where: { groupId: group.id, ...occupancy(now) },
      });
      if (used >= capacity(group))
        fail(409, "El grupo se ha quedado sin vacantes.");
      const entry = await tx.enrollment.create({
        data: {
          userId,
          groupId: group.id,
          period: c.period,
          activePeriod: c.period,
          area: choice.area,
          requestKey,
          requestHash,
          termsVersion: "v1",
          career: choice.career,
          university: choice.university,
          expiresAt: new Date(Math.min(+now + 2 * dayMs, +c.closes)),
          payment: { create: { amount: c.fee } },
        },
        include: enrollmentDetails,
      });
      await tx.draft.deleteMany({ where: { userId, period: c.period } });
      return entry;
    },
    { isolationLevel: "ReadCommitted" },
  );
  res.status(201).json(enrollment);
});
portal.post("/estudiante/matriculas/:id/anulaciones", async (req, res) => {
  await db.$transaction(async (tx) => {
    const userId = req.user.id;
    await tx.$queryRaw`SELECT id FROM User WHERE id = ${userId} FOR UPDATE`;
    const now = new Date();
    await expire(tx, userId, now);
    const eligible = {
      id: req.params.id,
      userId,
      state: "RESERVADA",
      payment: { state: { in: unpaidStates } },
    };
    const changed = await tx.enrollment.updateMany({
      where: eligible,
      data: { state: "ANULADA", activePeriod: null, cancelledAt: now },
    });
    if (!changed.count) fail(409, "Esta reserva ya no admite anulación.");
    await tx.payment.update({
      where: { enrollmentId: req.params.id },
      data: { state: "ANULADO" },
    });
  });
  res.sendStatus(204);
});

function assignedCampus(staffId) {
  return { ...activeCampus, scopes: { some: { userId: staffId } } };
}

function cashScope(staffId) {
  return { group: { campus: assignedCampus(staffId) } };
}

portal.use(
  "/gestion/caja/reservas",
  authenticate,
  roles("PERSONAL_ADMINISTRATIVO"),
);
portal.get("/gestion/caja/reservas", async (req, res) => {
  const now = new Date();
  const reservations = await db.enrollment.findMany({
    where: cashScope(req.user.id),
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      state: true,
      expiresAt: true,
      user: { select: { name: true, surname: true, dni: true } },
      group: {
        select: {
          name: true,
          campus: { select: { name: true } },
          cycle: { select: { name: true } },
        },
      },
      payment: enrollmentDetails.payment,
    },
  });
  res.json(
    reservations.map((reservation) => {
      if (reservation.state !== "RESERVADA" || reservation.expiresAt > now)
        return reservation;
      const payment = reservation.payment;
      return {
        ...reservation,
        state: "VENCIDA",
        payment: payment && { ...payment, state: "VENCIDO" },
      };
    }),
  );
});

portal.post("/gestion/caja/reservas/:id/decision", async (req, res) => {
  const { decision } = req.body;
  if (decision !== "APROBADO" && decision !== "RECHAZADO")
    fail(422, "Selecciona si deseas aprobar o rechazar el pago.");
  const approved = decision === "APROBADO";
  const reason = approved ? null : field(req.body.reason, "motivo", { max: 300 });
  const amount = approved ? field(req.body.amount, "importe recibido") : null;
  if (approved && !/^\d{1,8}(?:[.,]\d{1,2})?$/.test(amount))
    fail(422, "Ingresa el importe recibido en soles.");

  const staffId = req.user.id;
  const where = { id: req.params.id, ...cashScope(staffId) };
  await db.$transaction(
    async (tx) => {
      const target = await tx.enrollment.findFirst({
        where,
        select: { userId: true, groupId: true },
      });
      if (!target) fail(404, "Reserva no encontrada.");
      await tx.$queryRaw`SELECT id FROM User WHERE id = ${target.userId} FOR UPDATE`;
      await tx.$queryRaw`SELECT id FROM StudyGroup WHERE id = ${target.groupId} FOR UPDATE`;
      const reservation = await tx.enrollment.findFirst({
        where,
        include: { payment: true },
      });
      if (!reservation) fail(404, "Reserva no encontrada.");
      const { payment, state, expiresAt } = reservation;
      if (!payment)
        fail(409, "La reserva no tiene un derecho de matrícula registrado.");
      if (
        approved &&
        Number(amount.replace(",", ".")).toFixed(2) !== payment.amount.toFixed(2)
      )
        fail(422, "El importe recibido debe coincidir con el derecho de matrícula.");
      if (approved && state === "CONFIRMADA" && payment.state === "PAGADO") return;
      if (
        state !== "RESERVADA" ||
        expiresAt <= new Date() ||
        !unpaidStates.includes(payment.state)
      )
        fail(409, "La reserva ya no admite pagos en caja.");
      if (!approved && payment.state === "RECHAZADO")
        fail(409, "Ya se registró un rechazo para este pago.");

      await tx.payment.update({
        where: { id: payment.id },
        data: {
          state: approved ? "PAGADO" : "RECHAZADO",
          cashDecisions: { create: { staffId, decision, reason } },
        },
      });
      if (approved) {
        await tx.enrollment.update({
          where: { id: reservation.id },
          data: { state: "CONFIRMADA" },
        });
      }
    },
    { isolationLevel: "ReadCommitted" },
  );
  res.sendStatus(204);
});

portal.get(
  "/gestion/grupos/:id/estudiantes",
  authenticate,
  roles("PERSONAL_ADMINISTRATIVO"),
  async (req, res) => {
    const id = Number(req.params.id);
    if (!/^[1-9]\d*$/.test(req.params.id) || id > 2147483647)
      fail(422, "El identificador del grupo no es válido.");

    const group = await db.studyGroup.findFirst({
      where: { id, campus: assignedCampus(req.user.id) },
      select: {
        reservations: {
          where: occupancy(new Date()),
          orderBy: [{ user: { surname: "asc" } }, { user: { name: "asc" } }, { id: "asc" }],
          select: {
            id: true,
            area: true,
            state: true,
            createdAt: true,
            expiresAt: true,
            user: { select: { name: true, surname: true, dni: true, email: true, phone: true } },
            payment: { select: { amount: true, state: true } },
          },
        },
      },
    });
    if (!group) fail(404, "Grupo no encontrado.");
    res.set("Cache-Control", "no-store").json(group.reservations);
  },
);

portal.get(
  "/gestion/panel",
  authenticate,
  roles("ADMINISTRADOR", "PERSONAL_ADMINISTRATIVO", "COORDINADOR_ACADEMICO"),
  async (req, res) => {
    const scope = req.user.role === "ADMINISTRADOR" ? activeGroup : { campus: assignedCampus(req.user.id) };
    const groups = await db.studyGroup.findMany({
      where: scope,
      include: {
        cycle: true,
        campus: true,
        schedules: visibleSchedules,
        _count: { select: { reservations: { where: occupancy(new Date()) } } },
      },
    });
    const inquiries =
      req.user.role === "COORDINADOR_ACADEMICO"
        ? []
        : await db.inquiry.findMany({
            where: scope,
            orderBy: { createdAt: "desc" },
            take: 50,
          });
    res.json({ groups, inquiries });
  },
);
portal.get(
  "/docente/agenda",
  authenticate,
  roles("DOCENTE"),
  async (req, res) => {
    const teacherId = req.user.id;
    const groups = await db.studyGroup.findMany({
      where: {
        ...activeGroup,
        OR: [
          { schedules: { some: { teacherId } } },
          { teacherId, schedules: { none: {} } },
        ],
      },
      include: {
        cycle: true,
        campus: true,
        schedules: { ...visibleSchedules, where: { teacherId } },
      },
    });
    res.json(groups);
  },
);
