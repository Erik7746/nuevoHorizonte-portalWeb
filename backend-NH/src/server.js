import express from "express";
import cookieParser from "cookie-parser";
import { auth, origin } from "./auth.js";
import { portal } from "./portal.js";
import { staff } from "./staff.js";
import { academic } from "./academic.js";
import { attendance } from "./attendance.js";
import { adminStudents } from "./admin-students.js";
import { adminEnrollments } from "./admin-enrollments.js";
import { db } from "./db.js";

const app = express();
app.disable("x-powered-by");
if (process.env.TRUST_PROXY === "loopback") app.set("trust proxy", "loopback");
app.use(express.json({ limit: "32kb" }), cookieParser());
app.use("/api/v1", (req, res, next) => {
  res.set("X-Content-Type-Options", "nosniff");
  if (
    !["GET", "HEAD", "OPTIONS"].includes(req.method) &&
    (req.get("X-Portal-Request") !== "web" ||
      (req.get("Origin") && req.get("Origin") !== origin))
  ) {
    return res
      .status(403)
      .json({ message: "Origen o cabecera de solicitud no válidos." });
  }
  next();
});
app.get("/api/v1/health", async (req, res) => {
  await db.$queryRaw`SELECT 1`;
  res.json({ status: "ok" });
});
app.use("/api/v1/auth", auth);
app.use("/api/v1/gestion/academico", academic);
app.use("/api/v1/gestion", staff);
app.use("/api/v1/gestion", adminStudents, adminEnrollments);
app.use("/api/v1", attendance);
app.use("/api/v1", portal);
app.use((req, res) =>
  res.status(404).json({ message: "Recurso no encontrado." }),
);
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  const status = err.status || 500;
  if (status >= 500)
    console.error(
      "Error al procesar",
      req.method,
      req.path,
      err.code || err.name,
    );
  res
    .status(status)
    .json({
      message:
        status < 500
          ? err.message
          : "No se pudo completar la operación. Inténtalo de nuevo.",
    });
});
const server = app.listen(
  Number(process.env.PORT || 3001),
  process.env.BIND_HOST || "127.0.0.1",
  () => console.log("API disponible en el puerto " + server.address().port),
);
for (const signal of ["SIGINT", "SIGTERM"])
  process.on(signal, () =>
    server.close(async () => {
      await db.$disconnect();
      process.exit(0);
    }),
  );
