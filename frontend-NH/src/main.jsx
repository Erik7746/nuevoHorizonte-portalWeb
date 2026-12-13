import { createRoot } from "react-dom/client";
import { BrowserRouter, Link, Route, Routes, useLocation } from "react-router";
import "@fontsource-variable/plus-jakarta-sans/index.css";
import "./style.css";
import { Layout, PageIntro } from "./layout.jsx";
import { Catalog, Campuses, Contact, Detail, Home } from "./public.jsx";
import { Account } from "./account.jsx";
import { Private } from "./private.jsx";
import { useEffect } from "react";
function Pages() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash === "#grupos") {
      document.getElementById("grupos")?.scrollIntoView();
    } else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="ciclos" element={<Catalog />} />
        <Route path="ciclos/:slug" element={<Detail />} />
        <Route path="sedes" element={<Campuses />} />
        <Route path="contacto" element={<Contact />} />
        {[
          "intranet",
          "registro",
          "recuperar-contrasena",
          "restablecer-contrasena",
          "verificar-correo",
          "autorizar-apoderado",
          "activar-cuenta",
        ].map((route) => (
          <Route key={route} path={route} element={<Account key={route} />} />
        ))}
        {[
          "estudiante", "estudiante/matricula/nueva", "estudiante/asistencia",
          "gestion", "gestion/estudiantes", "gestion/estudiantes/nuevo", "gestion/estudiantes/:id",
          "gestion/matriculas", "gestion/matriculas/:id", "docente", "docente/asistencia",
        ].map(
          (route) => (
            <Route key={route} path={route} element={<Private key={route} />} />
          ),
        )}
        {["privacidad", "terminos"].map((route) => (
          <Route
            key={route}
            path={route}
            element={
              <>
                <PageIntro
                  label="Academia"
                  title={
                    route === "privacidad"
                      ? "Aviso de privacidad"
                      : "Términos de uso"
                  }
                />
                <div className="wrap section">
                  <article className="card">
                    <h2>
                      {route === "privacidad"
                        ? "Uso de tus datos"
                        : "Acceso y matrícula"}
                    </h2>
                    <p>
                      {route === "privacidad"
                        ? "La academia usa tus datos de identidad, contacto, colegio y apoderado para administrar tu cuenta, atender consultas y gestionar tu matrícula. El acceso interno se limita según la función y sede del personal."
                        : "Cada cuenta es personal. Revisa el ciclo, grupo, horario y precio antes de enviar una reserva. La reserva asigna una vacante temporal y está sujeta a la fecha de vencimiento indicada en la intranet."}
                    </p>
                    <Link className="textlink" to="/contacto">
                      Contacto e informes
                    </Link>
                  </article>
                </div>
              </>
            }
          />
        ))}
        <Route
          path="*"
          element={
            <div className="wrap section">
              <h1>Página no encontrada</h1>
              <Link className="btn blue" to="/">
                Volver al inicio
              </Link>
            </div>
          }
        />
      </Route>
    </Routes>
  );
}
createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Pages />
  </BrowserRouter>,
);
