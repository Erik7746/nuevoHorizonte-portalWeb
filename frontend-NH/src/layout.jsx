import { useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router";
import { Menu, X, UserRound, ArrowUpRight } from "lucide-react";
import { panel, useResource } from "./api.js";

export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Nuevo Horizonte, inicio">
      <img src="/brand/isotipo.svg" alt="" width="38" height="38" />
      <span>
        <strong>Nuevo Horizonte</strong>
        <small>ACADEMIA PREUNIVERSITARIA</small>
      </span>
    </Link>
  );
}
export function Layout() {
  const { pathname } = useLocation();
  return <Frame key={pathname.split("/")[1]} pathname={pathname} />;
}
function Frame({ pathname }) {
  const [open, setOpen] = useState(false);
  const { data: user } = useResource("/auth/contexto", pathname);
  const links = [
    ["/", "Inicio"],
    ["/ciclos", "Ciclos"],
    ["/sedes", "Sedes"],
    ["/contacto", "Contacto"],
  ];
  return (
    <>
      <a href="#contenido" className="skip">
        Ir al contenido
      </a>
      <header className="top">
        <div className="wrap headrow">
          <Brand />
          <nav
            className={open ? "nav open" : "nav"}
            aria-label="Navegación principal"
          >
            {links.map(([url, name]) => (
              <NavLink
                key={url}
                end={url === "/"}
                to={url}
                onClick={() => setOpen(false)}
              >
                {name}
              </NavLink>
            ))}
          </nav>
          <div className="actions">
            <Link
              className="btn outline small"
              to={user ? panel(user.role) : "/intranet"}
            >
              <UserRound size={16} />
              {user ? "Mi panel" : "Intranet"}
            </Link>
            <Link className="btn blue small enroll-nav" to="/ciclos">
              Matricúlate <ArrowUpRight size={15} />
            </Link>
            <button
              type="button"
              className="menu-btn"
              aria-label="Menú principal"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main id="contenido">
        <Outlet />
      </main>
      <footer>
        <div className="wrap foot">
          <Brand />
          <div>
            <b>Academia</b>
            <Link to="/ciclos">Oferta académica</Link>
            <Link to="/sedes">Nuestras sedes</Link>
          </div>
          <div>
            <b>Estudiantes</b>
            <Link to="/intranet">Intranet</Link>
            <Link to="/registro">Crear cuenta</Link>
          </div>
          <div>
            <b>Admisión</b>
            <Link to="/contacto">Contacto e informes</Link>
            <Link to="/privacidad">Privacidad</Link>
            <Link to="/terminos">Términos de uso</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
export function PageIntro({ label, title, children }) {
  return (
    <div className="pagehead">
      <div className="wrap">
        <div className="kicker">{label}</div>
        <h1>{title}</h1>
        {children && <p>{children}</p>}
      </div>
    </div>
  );
}
export function Notice({ children, error = false }) {
  return (
    <p
      className={"notice " + (error ? "error" : "")}
      role={error ? "alert" : "status"}
    >
      {children}
    </p>
  );
}
export function Loading({ error }) {
  return (
    <div className="wrap gap-block">
      <Notice error={!!error}>
        {error?.message || "Cargando información…"}
      </Notice>
    </div>
  );
}
export function Field({ label, children, ...props }) {
  return (
    <label className="field">
      <span>{label}</span>
      {children || <input {...props} />}
    </label>
  );
}
