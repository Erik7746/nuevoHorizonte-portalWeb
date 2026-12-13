import { useState } from "react";
import { Link } from "react-router";
import { api, localTime, money, useResource } from "./api.js";
import { Field, Notice } from "./layout.jsx";

const reservationsPath = "/gestion/caja/reservas";

export function CashDesk() {
  const [revision, setRevision] = useState(0);
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState("");
  const { data: reservations, error } = useResource(reservationsPath, revision, 20000);
  const search = query.trim().toLocaleLowerCase("es-PE");
  const results = reservations?.filter(({ id, user }) =>
    [id, user.dni, user.name + " " + user.surname].some((value) =>
      value?.toLocaleLowerCase("es-PE").includes(search),
    ),
  );

  function recorded(decision) {
    setMessage(
      decision === "APROBADO"
        ? "Pago aprobado. La matrícula está confirmada."
        : "Pago rechazado. El motivo está visible para el estudiante.",
    );
    setRevision((n) => n + 1);
  }

  return (
    <section className="card">
      <h2>Reservas y pagos en caja</h2>
      {message && <Notice>{message}</Notice>}
      {error && (
        <>
          <Notice error>{error.message}</Notice>
          <button className="btn outline" onClick={() => setRevision((n) => n + 1)}>
            Reintentar
          </button>
        </>
      )}
      {!reservations && !error && <Notice>Cargando reservas…</Notice>}
      {reservations?.length === 0 && <p>Aún no hay reservas en tus sedes.</p>}
      {reservations?.length > 0 && (
        <>
          <Field
            label="Buscar por código, DNI o estudiante"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {!results.length && <p>No hay reservas que coincidan con la búsqueda.</p>}
          {results.map((reservation) => (
            <CashReservation
              key={reservation.id}
              reservation={reservation}
              recorded={recorded}
            />
          ))}
        </>
      )}
    </section>
  );
}

function CashReservation({ reservation, recorded }) {
  const { id, state, user, group, expiresAt, payment } = reservation;
  const [decision, setDecision] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const rejected = payment?.state === "RECHAZADO";
  const canDecide =
    state === "RESERVADA" && (payment?.state === "PENDIENTE" || rejected);
  const lastDecision = payment?.cashDecisions[0];

  async function submit(e) {
    e.preventDefault();
    const body = { decision, ...Object.fromEntries(new FormData(e.currentTarget)) };
    setBusy(true);
    setError("");
    try {
      await api(reservationsPath + "/" + id + "/decision", { method: "POST", body });
      recorded(decision);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <article className="enrollment">
      <span className="badge">{state}</span>
      <h3>{user.name} {user.surname}</h3>
      <p>{group.cycle.name} · {group.name} · {group.campus.name}</p>
      <p>DNI {user.dni || "sin registrar"}</p>
      <small>Código {id}</small>
      <p><Link className="textlink" to={"/gestion/matriculas/" + id}>Ver historial de matrícula</Link></p>
      <div className="spread">
        <span>Derecho de matrícula</span>
        <b>{payment ? `${money(payment.amount)} · ${payment.state}` : "Sin cargo registrado"}</b>
      </div>
      {state === "RESERVADA" && <p>Vence el {localTime(expiresAt)} (Lima).</p>}
      {lastDecision?.reason && <p>Motivo del rechazo. {lastDecision.reason}</p>}
      {payment?.state === "PAGADO" && lastDecision && (
        <p>Pago en caja registrado el {localTime(lastDecision.createdAt)} (Lima).</p>
      )}
      {error && <Notice error>{error}</Notice>}
      {canDecide && !decision && (
        <div className="hero-actions">
          <button className="btn blue" onClick={() => setDecision("APROBADO")}>Aprobar pago</button>
          {!rejected && (
            <button className="btn outline" onClick={() => setDecision("RECHAZADO")}>Rechazar pago</button>
          )}
        </div>
      )}
      {canDecide && decision && (
        <form onSubmit={submit}>
          {decision === "APROBADO" ? (
            <Field
              label="Importe recibido en caja (S/)"
              name="amount"
              inputMode="decimal"
              maxLength={11}
              required
            />
          ) : (
            <Field
              label="Motivo visible para el estudiante"
              name="reason"
              maxLength={300}
              required
            />
          )}
          <div className="hero-actions">
            <button className="btn blue" disabled={busy}>
              {decision === "APROBADO" ? "Confirmar cobro" : "Confirmar rechazo"}
            </button>
            <button
              className="btn outline"
              type="button"
              disabled={busy}
              onClick={() => {
                setDecision("");
                setError("");
              }}
            >
              Volver
            </button>
          </div>
        </form>
      )}
    </article>
  );
}
