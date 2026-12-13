import { db } from "../src/db.js";
import { field } from "../src/validation.js";

try {
  const [name, address, hours] = process.argv.slice(2);
  const campus = await db.campus.upsert({
    where: { id: "central" },
    update: {},
    create: {
      id: "central",
      name: field(name, "nombre de la sede", { max: 191 }),
      address: field(address, "dirección", { max: 191 }),
      hours: field(hours, "horario de atención", { max: 191 }),
      main: true,
    },
  });
  console.log(`Sede Central disponible en la base de datos (${campus.name}).`);
} catch (error) {
  console.error(error.status ? error.message : "No se pudo registrar la sede. Revisa la conexión y las migraciones.");
  process.exitCode = 1;
} finally {
  await db.$disconnect();
}
