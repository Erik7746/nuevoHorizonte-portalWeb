import { useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router";
import {
  ArrowLeft,
  CalendarDays,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";
import { api, panel, useResource } from "./api.js";
import { Field, Notice } from "./layout.jsx";

function returnPath(value) {
  const paths = /^(?:\/estudiante(?:[/?]|$)|\/docente\/asistencia(?:\?|$)|\/gestion\/(?:estudiantes|matriculas)(?:\/[a-z0-9-]+)?(?:\?|$))/;
  return paths.test(value || "") ? value : "";
}
export function Account() {
  const { pathname, hash } = useLocation();
  const [params] = useSearchParams(),
    navigate = useNavigate();
  const [busy, setBusy] = useState(false),
    [message, setMessage] = useState(""),
    [error, setError] = useState(""),
    [birthday, setBirthday] = useState("");
  const register = pathname === "/registro",
    login = pathname === "/intranet",
    recover = pathname === "/recuperar-contrasena";
  const { data: settings } = useResource(login ? "/auth/configuracion" : null);
  const invite = pathname === "/activar-cuenta";
  const assisted = invite && params.get("tipo") === "estudiante";
  const reset = pathname === "/restablecer-contrasena" || invite,
    guardian = pathname === "/autorizar-apoderado",
    verify = pathname === "/verificar-correo";
  const token = new URLSearchParams(hash.slice(1)).get("token");
  const next =
    returnPath(params.get("volver")) ||
    returnPath(sessionStorage.getItem("nh-return"));
  const suffix = next ? "?volver=" + encodeURIComponent(next) : "";
  const adultDate = new Date(birthday + "T00:00:00Z");
  adultDate.setUTCFullYear(adultDate.getUTCFullYear() + 18);
  const minor = birthday && adultDate > new Date(Date.now() - 5 * 3600000);
  const title = login
    ? "Iniciar sesión"
    : register
      ? "Registro de estudiante"
      : recover
        ? "Recuperar contraseña"
        : invite
          ? assisted ? "Activa tu cuenta de estudiante" : "Activa tu cuenta del equipo"
          : reset
            ? "Restablecer contraseña"
            : guardian
              ? "Autorización del apoderado"
              : "Verificar correo";
  async function submit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    const b = Object.fromEntries(new FormData(e.currentTarget));
    try {
      if (next) sessionStorage.setItem("nh-return", next);
      if (login) {
        const user = await api("/auth/sesion", {
          method: "POST",
          body: { ...b, remember: b.remember === "on" },
        });
        sessionStorage.removeItem("nh-return");
        const home = panel(user.role);
        const destination = next.split("?")[0];
        navigate(destination === home || destination.startsWith(home + "/") ? next : home, {
          replace: true,
        });
      } else {
        if ((register || reset) && b.password !== b.confirm)
          throw new Error("Las contraseñas deben coincidir.");
        const path = register
          ? "registro"
          : recover
            ? "recuperar-contrasena"
            : invite
              ? "activar-cuenta"
              : reset
                ? "restablecer-contrasena"
                : guardian
                  ? token
                    ? "autorizar-apoderado"
                    : "reenviar-autorizacion"
                  : token
                    ? "confirmar-correo"
                    : "reenviar-verificacion";
        const result = await api("/auth/" + path, {
          method: "POST",
          body: { ...b, token, consent: b.consent === "on", ...(assisted ? { tipo: "estudiante" } : {}) },
        });
        setMessage(result.message);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="account-shell">
      <aside className="account-copy">
        <div className="kicker light">Intranet · Nuevo Horizonte</div>
        <h1>
          {register
            ? "Crea tu cuenta y asegura tu vacante"
            : "Bienvenido a Nuevo Horizonte"}
        </h1>
        <p>Tu preparación, tus horarios y tu matrícula en un solo lugar.</p>
        <ul>
          <li>
            <GraduationCap /> Consulta los ciclos académicos
          </li>
          <li>
            <CalendarDays /> Elige tu grupo y horario
          </li>
          <li>
            <ShieldCheck /> Revisa el estado de tu matrícula
          </li>
        </ul>
      </aside>
      <div className="account-form">
        <Link className="textlink" to="/">
          <ArrowLeft size={16} /> Volver al inicio
        </Link>
        <h2>{title}</h2>
        {message ? (
          <>
            <Notice>{message}</Notice>
            <Link className="btn blue" to={"/intranet" + suffix}>
              Ir a Intranet
            </Link>
          </>
        ) : (
          <form onSubmit={submit}>
            {login && (
              <>
                <Field
                  label="Correo o DNI de estudiante"
                  name="identifier"
                  autoComplete="username"
                  required
                />
                <Field
                  label="Contraseña"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                />
                <div className="spread">
                  <label className="check">
                    <input type="checkbox" name="remember" /> Recordarme
                  </label>
                  <Link className="textlink" to="/recuperar-contrasena">
                    Olvidé mi contraseña
                  </Link>
                </div>
              </>
            )}
            {register && (
              <>
                <div className="pair">
                  <Field
                    label="Nombres"
                    name="name"
                    required
                    autoComplete="given-name"
                  />
                  <Field
                    label="Apellidos"
                    name="surname"
                    required
                    autoComplete="family-name"
                  />
                </div>
                <div className="pair">
                  <Field
                    label="DNI"
                    name="dni"
                    inputMode="numeric"
                    pattern="[0-9]{8}"
                    maxLength="8"
                    required
                  />
                  <Field
                    label="Fecha de nacimiento"
                    name="birthday"
                    type="date"
                    value={birthday}
                    onChange={(e) => setBirthday(e.target.value)}
                    required
                  />
                </div>
                <div className="pair">
                  <Field
                    label="Correo electrónico"
                    name="email"
                    type="email"
                    required
                  />
                  <Field label="Celular" name="phone" type="tel" required />
                </div>
                <Field label="Colegio de procedencia" name="school" />
                {minor && (
                  <fieldset>
                    <legend>Datos del apoderado</legend>
                    <Field
                      label="Nombre completo"
                      name="guardianName"
                      required
                    />
                    <Field label="Vínculo" name="guardianRelation" required />
                    <div className="pair">
                      <Field
                        label="Correo del apoderado"
                        name="guardianEmail"
                        type="email"
                        required
                      />
                      <Field
                        label="Celular del apoderado"
                        name="guardianPhone"
                        required
                      />
                    </div>
                  </fieldset>
                )}
              </>
            )}
            {(reset || register) && (
              <div className="pair">
                <Field
                  label="Contraseña (mín. 12 caracteres)"
                  name="password"
                  type="password"
                  minLength="12"
                  autoComplete="new-password"
                  required
                />
                <Field
                  label="Confirmar contraseña"
                  name="confirm"
                  type="password"
                  autoComplete="new-password"
                  required
                />
              </div>
            )}
            {(register || assisted) && (
              <label className="check">
                <input name="consent" required type="checkbox" />
                <span>
                  Acepto los{" "}
                  <Link to="/terminos" target="_blank">
                    términos de uso
                  </Link>{" "}
                  y el{" "}
                  <Link to="/privacidad" target="_blank">
                    aviso de privacidad
                  </Link>
                  .
                </span>
              </label>
            )}
            {(recover || ((verify || guardian) && !token)) && (
              <Field
                label="Correo registrado del estudiante o usuario"
                type="email"
                name="email"
                required
              />
            )}
            {guardian && token && (
              <p>
                Al confirmar, autorizas que el estudiante indicado en el correo
                reserve una vacante en la academia.
              </p>
            )}
            {verify && token && (
              <p>Confirma el correo de tu cuenta para acceder a la intranet.</p>
            )}
            {error && <Notice error>{error}</Notice>}
            <button className="btn blue wide" disabled={busy}>
              {busy
                ? "Procesando…"
                : login
                  ? "Ingresar"
                  : register
                    ? "Crear cuenta"
                    : recover
                      ? "Enviar enlace"
                      : reset
                        ? "Guardar contraseña"
                        : token
                          ? "Confirmar"
                          : "Reenviar enlace"}
            </button>
            {login && (
              <div className="account-links">
                <Link to={"/registro" + suffix}>
                  Crear cuenta de estudiante
                </Link>
                {settings?.studentEmailVerificationRequired && <Link to="/verificar-correo">Reenviar verificación</Link>}
              </div>
            )}
            {!login && (
              <Link className="textlink" to={"/intranet" + suffix}>
                Volver a iniciar sesión
              </Link>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
