import { randomBytes } from "node:crypto";
import {
  chmod,
  link,
  mkdir,
  readFile,
  unlink,
  writeFile,
} from "node:fs/promises";
import bcrypt from "bcryptjs";
import { db } from "../src/db.js";

const directory = new URL("../.local/", import.meta.url);
const credentialsFile = new URL("cuentas-prueba.json", directory);
const accounts = [
  { role: "ADMINISTRADOR", alias: "administrador", name: "Administrador" },
  {
    role: "PERSONAL_ADMINISTRATIVO",
    alias: "administrativo",
    name: "Administrativo",
    campus: "central",
  },
  {
    role: "COORDINADOR_ACADEMICO",
    alias: "coordinador",
    name: "Coordinación",
    campus: "central",
  },
  { role: "DOCENTE", alias: "docente", name: "Docente" },
  {
    role: "ESTUDIANTE",
    alias: "estudiante",
    name: "Estudiante",
    profile: {
      dni: "00000000",
      birthday: new Date("2006-04-15"),
      phone: "900000000",
      school: "Colegio de prueba",
      acceptedTerms: "v1",
    },
  },
].map((account, index) => ({
  ...account,
  id: "de000000-0000-4000-8000-00000000000" + (index + 1),
  email: account.alias + "@nh-pruebas.example",
}));

async function loadCredentials() {
  await mkdir(directory, { recursive: true, mode: 0o700 });
  try {
    const raw = await readFile(credentialsFile, "utf8");
    await chmod(credentialsFile, 0o600);
    return JSON.parse(raw);
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }

  const credentials = accounts.map(({ role, email }) => ({
    role,
    email,
    password: randomBytes(24).toString("base64url"),
  }));
  const tempFile = new URL(
    "cuentas-" + randomBytes(8).toString("hex") + ".tmp",
    directory,
  );
  await writeFile(tempFile, JSON.stringify(credentials, null, 2) + "\n", {
    flag: "wx",
    mode: 0o600,
  });
  try {
    await link(tempFile, credentialsFile);
    return credentials;
  } catch (error) {
    if (error.code !== "EEXIST") throw error;
    return JSON.parse(await readFile(credentialsFile, "utf8"));
  } finally {
    await unlink(tempFile);
  }
}

try {
  if (process.env.NODE_ENV !== "development") {
    throw new Error(
      "La semilla de cuentas de prueba requiere NODE_ENV=development.",
    );
  }
  if (!(await db.campus.findUnique({ where: { id: "central" } }))) {
    throw new Error(
      "Ejecuta npm run db:seed antes de generar las cuentas de prueba.",
    );
  }

  const credentials = await loadCredentials();
  const savedPasswords = new Map(
    credentials.map(({ email, password }) => [email, password]),
  );
  const existing = await db.user.findMany({
    where: { id: { in: accounts.map(({ id }) => id) } },
    select: { id: true, passwordHash: true },
  });
  const existingHashes = new Map(
    existing.map(({ id, passwordHash }) => [id, passwordHash]),
  );
  const passwords = new Map();
  for (const { id, email } of accounts) {
    const password = savedPasswords.get(email);
    if (typeof password !== "string" || !/^[A-Za-z0-9_-]{32}$/.test(password)) {
      throw new Error(
        "El archivo local de cuentas de prueba tiene un formato inválido.",
      );
    }
    const currentHash = existingHashes.get(id);
    if (!currentHash || !(await bcrypt.compare(password, currentHash))) {
      passwords.set(id, await bcrypt.hash(password, 12));
    }
  }

  await db.$transaction(async (tx) => {
    for (const { id, email, name, role, profile, campus } of accounts) {
      const passwordHash = passwords.get(id);
      const account = { email, role, enabled: true };
      await tx.user.upsert({
        where: { id },
        create: {
          id,
          ...account,
          name,
          surname: "Prueba",
          verifiedAt: new Date(),
          passwordHash: passwordHash ?? existingHashes.get(id),
          ...profile,
        },
        update: { ...account, ...(passwordHash ? { passwordHash } : {}) },
      });
      if (passwordHash && existingHashes.has(id)) {
        await tx.session.deleteMany({ where: { userId: id } });
      }
      if (campus) {
        await tx.staffScope.upsert({
          where: { userId_campusId: { userId: id, campusId: campus } },
          create: { userId: id, campusId: campus },
          update: {},
        });
      }
    }

    const teacherId = accounts.find(({ role }) => role === "DOCENTE").id;
    const demoGroup = { cycleId: "anual-2027", campusId: "central" };
    const hasGroup = await tx.studyGroup.findFirst({
      where: { ...demoGroup, teacherId },
    });
    if (!hasGroup) {
      const available = await tx.studyGroup.findFirst({
        where: { ...demoGroup, teacherId: null },
        orderBy: { id: "asc" },
        select: { id: true },
      });
      if (available) {
        await tx.studyGroup.updateMany({
          where: { id: available.id, teacherId: null },
          data: { teacherId },
        });
      }
    }
  });

  console.log(
    "Cinco cuentas listas. Consulta las credenciales en .local/cuentas-prueba.json.",
  );
} catch (error) {
  console.error(
    error.code === "P2002"
      ? "Un correo o DNI reservado para la semilla ya pertenece a otra cuenta."
      : (error.code ?? error.message),
  );
  process.exitCode = 1;
} finally {
  await db.$disconnect();
}
