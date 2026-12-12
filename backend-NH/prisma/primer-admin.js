import { db } from "../src/db.js";
import { deliver } from "../src/auth.js";
import { createStaffAccount } from "../src/staff.js";
import { emailAddress, fail } from "../src/validation.js";

try {
  const [recipient, name, surname] = process.argv.slice(2);
  if (!recipient || !name || !surname)
    fail(422, 'Uso: npm run admin:inicial -- correo "Nombres" "Apellidos"');
  const email = emailAddress(recipient);
  // La clave fija garantiza un único arranque, incluso si dos operadores lo ejecutan a la vez.
  const id = "00000000-0000-4000-8000-000000000001";
  let user = await db.user.findUnique({ where: { id } });
  if (user && (user.verifiedAt || user.email !== email || !user.enabled))
    fail(409, "El administrador inicial ya está configurado.");
  if (!user) {
    if (await db.user.count({ where: { role: "ADMINISTRADOR" } }))
      fail(409, "Ya existe un administrador.");
    user = await createStaffAccount({
      id,
      email,
      name,
      surname,
      role: "ADMINISTRADOR",
    });
  }
  await deliver(user, "invite");
  console.log(
    "Invitación de un solo uso emitida para el primer administrador.",
  );
} catch (err) {
  console.error(
    err.status
      ? err.message
      : "No se pudo inicializar la cuenta. Revisa la base de datos y el correo.",
  );
  process.exitCode = 1;
} finally {
  await db.$disconnect();
}
