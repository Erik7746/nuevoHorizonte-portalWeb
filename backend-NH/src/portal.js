import { Router } from "express";
import { db } from "./db.js";
import { authenticate, requestLimit, roles } from "./auth.js";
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
async function cycles(where = {}) {
  const now = new Date();
  const todayInLima = new Date(now.getTime() - 5 * 3600000);
  todayInLima.setUTCHours(0, 0, 0, 0);
  const items = await db.cycle.findMany({
    where: { published: true, end: { gte: todayInLima }, ...where },
    orderBy: { rank: "asc" },
    include: {
      groups: {
        include: {
          campus: true,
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
    campuses: await db.campus.findMany({ orderBy: { main: "desc" } }),
  }),
);
portal.get("/publico/ciclos", async (req, res) => res.json(await cycles()));
portal.get("/publico/ciclos/:slug", async (req, res) => {
  const [cycle] = await cycles({ slug: req.params.slug });
  if (!cycle) fail(404, "Ciclo no encontrado.");
  res.json(cycle);
});
portal.get("/publico/sedes", async (req, res) =>
  res.json(await db.campus.findMany({ orderBy: { main: "desc" } })),
);
portal.post(
  "/publico/consultas",
  requestLimit(20, 3600000),
  async (req, res) => {
    const b = req.body;
    const campus = await db.campus.findFirst({
      where: b.campusId ? { id: field(b.campusId, "sede") } : { main: true },
    });
    if (!campus || b.consent !== true)
      fail(422, "Revisa la sede y la autorización de contacto.");
    if (
      b.cycle &&
      !(await db.cycle.findFirst({
        where: { slug: field(b.cycle, "ciclo"), published: true },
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

async function expire(tx, userId, now) {
  const where = { userId, state: "RESERVADA", expiresAt: { lte: now } };
  await tx.payment.updateMany({
    where: { state: "PENDIENTE", enrollment: where },
    data: { state: "VENCIDO" },
  });
  await tx.enrollment.updateMany({
    where,
    data: { state: "VENCIDA", activePeriod: null },
  });
}
const enrollmentDetails = {
  group: { include: { campus: true, cycle: true } },
  payment: true,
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
portal.put("/estudiante/matricula/borrador", async (req, res) => {
  const choice = readChoice(req.body);
  if (!Number.isSafeInteger(choice.groupId) || choice.groupId < 0)
    fail(422, "Grupo no válido.");
  const period = choice.period,
    userId = req.user.id;
  const cycle = await db.cycle.findFirst({
    where: { slug: choice.cycle, published: true, period },
    include: { groups: true },
  });
  if (
    !cycle ||
    !cycle.areas.includes(choice.area) ||
    (choice.groupId && !cycle.groups.some((g) => g.id === choice.groupId))
  )
    fail(422, "Revisa tu selección.");
  await db.draft.upsert({
    where: { userId_period: { userId, period } },
    update: { choice },
    create: { userId, period, choice },
  });
  res.json(choice);
});
function overlaps(a, b) {
  const start = Math.max(+a.cycle.start, +b.cycle.start);
  const end = Math.min(+a.cycle.end, +b.cycle.end);
  if (start > end || a.fromMin >= b.untilMin || b.fromMin >= a.untilMin)
    return false;
  for (let d = start; d <= Math.min(start + 6 * dayMs, end); d += dayMs) {
    const weekday = new Date(d).getUTCDay();
    if (a.days.includes(weekday) && b.days.includes(weekday)) return true;
  }
  return false;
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
        !student.verifiedAt ||
        (isMinor(student.birthday) && !student.guardianApprovedAt)
      )
        fail(422, "Completa tu colegio y las verificaciones de tu perfil.");
      await tx.$queryRaw`SELECT id FROM StudyGroup WHERE id = ${choice.groupId} FOR UPDATE`;
      const group = await tx.studyGroup.findUnique({
        where: { id: choice.groupId },
        include: { cycle: true },
      });
      const c = group?.cycle;
      if (
        !c?.published ||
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
        include: { group: { include: { cycle: true } } },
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
    await expire(tx, userId, new Date());
    const eligible = {
      id: req.params.id,
      userId,
      state: "RESERVADA",
      payment: { state: "PENDIENTE" },
    };
    const changed = await tx.enrollment.updateMany({
      where: eligible,
      data: { state: "ANULADA", activePeriod: null },
    });
    if (!changed.count) fail(409, "Esta reserva ya no admite anulación.");
    await tx.payment.update({
      where: { enrollmentId: req.params.id },
      data: { state: "ANULADO" },
    });
  });
  res.sendStatus(204);
});
portal.get(
  "/gestion/panel",
  authenticate,
  roles("ADMINISTRADOR", "PERSONAL_ADMINISTRATIVO", "COORDINADOR_ACADEMICO"),
  async (req, res) => {
    const scope =
      req.user.role === "ADMINISTRADOR"
        ? {}
        : {
            campusId: {
              in: (
                await db.staffScope.findMany({ where: { userId: req.user.id } })
              ).map((s) => s.campusId),
            },
          };
    const groups = await db.studyGroup.findMany({
      where: scope,
      include: {
        cycle: true,
        campus: true,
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
    res.json(
      await db.studyGroup.findMany({
        where: { teacherId: req.user.id },
        include: { cycle: true, campus: true },
      }),
    );
  },
);
