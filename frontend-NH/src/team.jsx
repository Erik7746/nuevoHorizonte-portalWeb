import { useState } from "react";
import { api, localTime, useResource } from "./api.js";
import { Field, Loading, Notice } from "./layout.jsx";

export const roleNames = {
  ADMINISTRADOR: "Administrador",
  PERSONAL_ADMINISTRATIVO: "Personal administrativo",
  COORDINADOR_ACADEMICO: "Coordinador académico",
  DOCENTE: "Docente",
  ESTUDIANTE: "Estudiante",
};
export function Team() {
  const [revision, refresh] = useState(0);
  const [role, setRole] = useState("PERSONAL_ADMINISTRATIVO"),
    [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(""),
    [error, setError] = useState("");
  const users = useResource("/gestion/usuarios", revision),
    sites = useResource("/publico/sedes");
  const needsCampus = [
    "COORDINADOR_ACADEMICO",
    "PERSONAL_ADMINISTRATIVO",
  ].includes(role);
  async function perform(path, body, success) {
    setBusy(true);
    setError("");
    setMessage("");
    try {
      await api("/gestion/invitaciones" + path, { method: "POST", body });
      setMessage(success);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      refresh((n) => n + 1);
      setBusy(false);
    }
  }
  async function create(e) {
    e.preventDefault();
    const form = e.currentTarget,
      data = new FormData(form);
    const campusIds = data.getAll("campus");
    if (needsCampus && !campusIds.length) {
      setError("Selecciona al menos una sede.");
      return;
    }
    const ok = await perform(
      "",
      {
        email: data.get("email"),
        name: data.get("name"),
        surname: data.get("surname"),
        role,
        campusIds,
      },
      "Invitación enviada. El enlace tiene una vigencia de 24 horas.",
    );
    if (ok) {
      form.reset();
      setRole("PERSONAL_ADMINISTRATIVO");
    }
  }
  return (
    <section className="card">
      <h2>Cuentas del equipo</h2>
      <form onSubmit={create}>
        <div className="pair">
          <Field label="Nombres" name="name" required />
          <Field label="Apellidos" name="surname" required />
        </div>
        <div className="pair">
          <Field label="Correo del equipo" name="email" type="email" required />
          <Field label="Rol">
            <select value={role} onChange={(e) => setRole(e.target.value)}>
              {Object.entries(roleNames)
                .filter(([key]) => key !== "ESTUDIANTE")
                .map(([key, name]) => (
                  <option value={key} key={key}>
                    {name}
                  </option>
                ))}
            </select>
          </Field>
        </div>
        {needsCampus && (
          <fieldset>
            <legend>Sedes asignadas</legend>
            {sites.data?.map((site) => (
              <label className="check" key={site.id}>
                <input type="checkbox" name="campus" value={site.id} />
                {site.name}
              </label>
            ))}
            {!sites.data && <Loading error={sites.error} />}
          </fieldset>
        )}
        <button
          className="btn blue"
          disabled={busy || (needsCampus && !sites.data)}
        >
          Enviar invitación
        </button>
      </form>
      {message && <Notice>{message}</Notice>}
      {error && <Notice error>{error}</Notice>}
      <h3>Cuentas internas</h3>
      {!users.data ? (
        <Loading error={users.error} />
      ) : (
        users.data.map((u) => (
          <article className="enrollment" key={u.id}>
            <div className="spread">
              <b>
                {u.name} {u.surname}
              </b>
              <span className="badge">
                {u.verifiedAt
                  ? "Activa"
                  : u.inviteExpires
                    ? "Invitada"
                    : "Sin invitación vigente"}
              </span>
            </div>
            <p>
              {roleNames[u.role]} · {u.email}
            </p>
            {u.scopes.length > 0 && (
              <small>{u.scopes.map((s) => s.campus.name).join(" · ")}</small>
            )}
            {u.inviteExpires && (
              <p>El enlace vence el {localTime(u.inviteExpires)} (Lima).</p>
            )}
            {!u.verifiedAt && (
              <div className="hero-actions">
                <button
                  type="button"
                  className="btn outline small"
                  disabled={busy}
                  onClick={() =>
                    perform(
                      "/" + u.id + "/reenviar",
                      {},
                      "Se emitió un nuevo enlace de activación.",
                    )
                  }
                >
                  Reenviar invitación
                </button>
                {u.inviteExpires && (
                  <button
                    type="button"
                    className="textlink"
                    disabled={busy}
                    onClick={() =>
                      perform(
                        "/" + u.id + "/revocar",
                        {},
                        "Enlace de invitación revocado.",
                      )
                    }
                  >
                    Revocar enlace
                  </button>
                )}
              </div>
            )}
          </article>
        ))
      )}
    </section>
  );
}
