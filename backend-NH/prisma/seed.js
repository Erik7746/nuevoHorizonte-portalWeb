import { db } from "../src/db.js";

const campuses = [
  [
    "central",
    "Sede Central",
    "Av. Los Andes 245, Puno",
    "Lun a sáb · 07:00–20:00",
  ],
  [
    "juliaca",
    "Sede Juliaca",
    "Jr. San Román 518, Juliaca",
    "Lun a sáb · 07:00–20:00",
  ],
  [
    "bellavista",
    "Sede Bellavista",
    "Av. El Sol 1020, Puno",
    "Lun a vie · 08:00–19:00",
  ],
];
const cycles = [
  [
    "anual-2027",
    "Ciclo Anual 2027",
    "Preparación integral para todas las áreas, con simulacros y acompañamiento académico.",
    40,
    "2027-03-08",
    "2027-12-10",
    280,
  ],
  [
    "semestral-2027-i",
    "Ciclo Semestral 2027-I",
    "Refuerza tu base y profundiza en los cursos que exige tu carrera.",
    20,
    "2027-04-05",
    "2027-08-20",
    300,
  ],
  [
    "intensivo-verano",
    "Ciclo Intensivo Verano",
    "Un programa de alto rendimiento para aprovechar al máximo el verano.",
    8,
    "2027-01-06",
    "2027-02-27",
    450,
  ],
  [
    "repaso-admision",
    "Ciclo Repaso Admisión",
    "Resolución de exámenes y simulacros para el tramo final de tu preparación.",
    6,
    "2027-09-06",
    "2027-10-15",
    320,
  ],
];
const areas = ["Ingenierías", "Ciencias de la Salud", "Sociales y Humanidades"];
const courseNames = [
  "Razonamiento Matemático",
  "Razonamiento Verbal",
  "Álgebra",
  "Geometría",
  "Física",
  "Química",
  "Biología",
  "Lenguaje",
];
try {
  for (const [id, name, address, hours] of campuses) {
    await db.campus.upsert({
      where: { id },
      update: {},
      create: { id, name, address, hours, main: id === "central", active: id === "central" },
    });
  }
  for (const [rank, row] of cycles.entries()) {
    const [slug, name, summary, weeks, start, end, tuition] = row;
    const data = {
      slug,
      name,
      summary,
      weeks,
      start: new Date(start),
      end: new Date(end),
      tuition,
      period: "2027-I",
      rank,
      priceUnit: rank < 2 ? "mes" : "ciclo completo",
      fee: 50,
      areas,
      courses: courseNames,
      universities: ["UNA Puno", "UNAJ"],
      published: true,
      opens: new Date(
        rank === 3 ? "2027-08-01T05:00:00Z" : "2026-10-01T05:00:00Z",
      ),
      closes: new Date(start + "T05:00:00Z"),
    };
    await db.$transaction(async (tx) => {
      if (await tx.cycle.findUnique({ where: { slug }, select: { slug: true } }))
        return;
      const campusIds = rank === 0 ? ["central"] : campuses.map(([id]) => id);
      await tx.cycle.create({
        data: { ...data, campusId: campusIds.length === 1 ? campusIds[0] : null },
      });
      for (const campusId of campusIds) {
        for (const name of courseNames) {
          const { id: courseId } = await tx.course.upsert({
            where: { campusId_name: { campusId, name } },
            update: {},
            create: { campusId, name },
          });
          await tx.cycleCourse.create({ data: { cycleId: slug, courseId } });
        }
      }
      for (const [i, shift] of ["Mañana", "Tarde", "Noche"].entries()) {
        const campusId = campusIds[(rank + i) % campusIds.length];
        const room = "Aula " + (201 + i);
        const { capacity: roomCapacity } = await tx.classroom.upsert({
          where: { campusId_name: { campusId, name: room } },
          update: {},
          create: { campusId, name: room, capacity: 40 },
        });
        await tx.studyGroup.create({
          data: {
            cycleId: slug,
            campusId,
            name: "Grupo " + ["A", "B", "C"][i],
            shift,
            room,
            days: [1, 2, 3, 4, 5],
            fromMin: [450, 840, 1110][i],
            untilMin: [750, 1140, 1320][i],
            capacity: rank === 2 ? 20 : 40,
            roomCapacity,
          },
        });
      }
    });
  }
  console.log("Catálogo de ejemplo disponible.");
} finally {
  await db.$disconnect();
}
