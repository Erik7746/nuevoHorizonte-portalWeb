import { useState } from "react";
import {
  Link,
  Navigate,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router";
import {
  CalendarDays,
  ChevronRight,
  ClipboardList,
  LogOut,
  UsersRound,
} from "lucide-react";
import {
  api,
  date,
  groupTime,
  localTime,
  money,
  panel,
  useResource,
} from "./api.js";
import { Field, Loading, Notice, PageIntro } from "./layout.jsx";

import { Team, roleNames } from "./team.jsx";
export function Private() {
  const { pathname, search } = useLocation(),
    navigate = useNavigate();
  const [revision, setRevision] = useState(0),
    [error, setError] = useState("");
  const { data: user, error: authError } = useResource(
    "/auth/sesion",
    revision,
  );
  if (authError?.status === 401)
    return (
      <Navigate
        replace
        to={"/intranet?volver=" + encodeURIComponent(pathname + search)}
      />
    );
  if (!user) return <Loading error={authError} />;
  if (
    !pathname.startsWith(panel(user.role) + "/") &&
    pathname !== panel(user.role)
  )
    return <Navigate replace to={panel(user.role)} />;
  async function logout() {
    try {
      await api("/auth/sesion", { method: "DELETE" });
      navigate("/intranet", { replace: true });
    } catch (e) {
      setError(e.message);
    }
  }
  return (
    <>
      <PageIntro
        label={roleNames[user.role]}
        title={
          pathname.endsWith("/nueva")
            ? "Matrícula en línea"
            : "Hola, " + user.name
        }
      >
        {pathname.endsWith("/nueva")
          ? "Elige tu ciclo, prepara tu horario y reserva tu vacante."
          : "Intranet de la Academia Nuevo Horizonte"}
      </PageIntro>
      <div className="wrap section">
        <div className="toolbar">
          <Link to={panel(user.role)}>Mi panel</Link>
          <button onClick={logout}>
            <LogOut size={15} /> Cerrar sesión
          </button>
        </div>
        {error && <Notice error>{error}</Notice>}
        {pathname.endsWith("/nueva") ? (
          <Wizard />
        ) : user.role === "ESTUDIANTE" ? (
          <Student user={user} refresh={() => setRevision((v) => v + 1)} />
        ) : (
          <Staff user={user} />
        )}
      </div>
    </>
  );
}
function Student({ user, refresh }) {
  const [revision, setRevision] = useState(0),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false),
    [cancel, setCancel] = useState("");
  const { data: entries, error: loadError } = useResource(
    "/estudiante/matriculas",
    revision,
  );
  async function saveSchool(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await api("/estudiante/perfil", {
        method: "PATCH",
        body: { school: new FormData(e.currentTarget).get("school") },
      });
      refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  async function release(id) {
    setBusy(true);
    setError("");
    try {
      await api("/estudiante/matriculas/" + id + "/anulaciones", {
        method: "POST",
        body: {},
      });
      setCancel("");
      setRevision((v) => v + 1);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  const birthday = new Date(user.birthday);
  birthday.setUTCFullYear(birthday.getUTCFullYear() + 18);
  return (
    <div className="detail">
      <div>
        <section className="card">
          <div className="spread">
            <h2>Mis matrículas</h2>
            <ClipboardList />
          </div>
          {error && <Notice error>{error}</Notice>}
          {!entries ? (
            <Notice error={!!loadError}>
              {loadError?.message || "Cargando matrículas…"}
            </Notice>
          ) : entries.length ? (
            entries.map((e) => (
              <article className="enrollment" key={e.id}>
                <span className="badge">{e.state}</span>
                <h3>{e.group.cycle.name}</h3>
                <p>
                  {e.area} · {e.group.name} · {e.group.campus.name}
                </p>
                <p>{groupTime(e.group)}</p>
                <small>Código {e.id}</small>
                <div className="spread">
                  <span>Derecho de matrícula</span>
                  <b>
                    {money(e.payment.amount)} · {e.payment.state}
                  </b>
                </div>
                {e.state === "RESERVADA" && (
                  <>
                    <p>
                      Reserva vigente hasta {localTime(e.expiresAt)} (Lima).
                    </p>
                    {cancel === e.id ? (
                      <div>
                        <p>Al anular se liberará la vacante.</p>
                        <button
                          className="btn outline"
                          disabled={busy}
                          onClick={() => release(e.id)}
                        >
                          Confirmar anulación
                        </button>{" "}
                        <button onClick={() => setCancel("")}>
                          Conservar reserva
                        </button>
                      </div>
                    ) : (
                      <button
                        className="textlink"
                        onClick={() => setCancel(e.id)}
                      >
                        Anular reserva
                      </button>
                    )}
                  </>
                )}
              </article>
            ))
          ) : (
            <p>
              Aún no tienes una matrícula. Consulta los ciclos y elige tu grupo.
            </p>
          )}
          <Link to="/estudiante/matricula/nueva" className="btn blue">
            Iniciar o continuar matrícula <ChevronRight size={16} />
          </Link>
        </section>
      </div>
      <aside className="card fee">
        <h2>Mi perfil</h2>
        <p>
          {user.name} {user.surname}
        </p>
        <p>{user.email}</p>
        <p>DNI {user.dni}</p>
        <form onSubmit={saveSchool}>
          <Field
            label="Colegio de procedencia"
            name="school"
            required
            defaultValue={user.school || ""}
          />
          <button className="btn outline" disabled={busy}>
            Guardar colegio
          </button>
        </form>
        {birthday > new Date() && !user.guardianApprovedAt && (
          <Link className="textlink" to="/autorizar-apoderado">
            Solicitar autorización del apoderado
          </Link>
        )}
      </aside>
    </div>
  );
}
function Wizard() {
  const [params] = useSearchParams();
  const { data: cycles, error } = useResource("/publico/ciclos");
  if (!cycles) return <Loading error={error} />;
  const open = cycles.filter((c) => c.status === "Matrícula abierta");
  if (!open.length)
    return <Notice>No hay grupos con matrícula abierta.</Notice>;
  const start = open.find((c) => c.slug === params.get("ciclo")) || open[0];
  return (
    <LoadWizard
      cycles={open}
      start={start}
      preselected={params.get("ciclo")}
      group={Number(params.get("grupo"))}
    />
  );
}
function LoadWizard({ cycles, start, preselected, group }) {
  const { data, error, key } = useResource(
    "/estudiante/matricula/borrador?periodoId=" +
      encodeURIComponent(start.period),
  );
  if (!key || error) return <Loading error={error} />;
  const selected =
    (!preselected && cycles.find((c) => c.slug === data?.cycle)) || start;
  const initial = data?.cycle === selected.slug ? data : {};
  return (
    <Steps
      cycles={cycles}
      initial={{
        cycle: selected.slug,
        period: selected.period,
        area: initial.area || selected.areas[0],
        groupId: group || initial.groupId || 0,
        career: initial.career || "",
        university: initial.university || "",
      }}
    />
  );
}
function Steps({ cycles, initial }) {
  const navigate = useNavigate();
  const [choice, setChoice] = useState(initial),
    [step, setStep] = useState(1),
    [accepted, setAccepted] = useState(false);
  const [message, setMessage] = useState(""),
    [busy, setBusy] = useState(false),
    [key, setKey] = useState(() => crypto.randomUUID());
  const cycle = cycles.find((c) => c.slug === choice.cycle),
    group = cycle.groups.find((g) => g.id === choice.groupId);
  function edit(values) {
    setChoice((p) => ({ ...p, ...values }));
    setAccepted(false);
    setKey(crypto.randomUUID());
  }
  async function next(e) {
    e.preventDefault();
    setMessage("");
    setBusy(true);
    try {
      if (step < 3) {
        if (step === 2 && (!group || group.available <= 0))
          throw new Error("Elige un grupo con vacantes.");
        await api("/estudiante/matricula/borrador", {
          method: "PUT",
          body: choice,
        });
        setStep(step + 1);
      } else {
        await api("/estudiante/matriculas", {
          method: "POST",
          headers: { "Idempotency-Key": key },
          body: { ...choice, accepted, fee: Number(cycle.fee).toFixed(2) },
        });
        navigate("/estudiante");
      }
    } catch (err) {
      setMessage(err.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="detail">
      <section className="card">
        <div className="stepper">
          {["Ciclo y área", "Grupo y horario", "Revisión"].map((name, i) => (
            <span key={name} className={step === i + 1 ? "current" : ""}>
              {i + 1}. {name}
            </span>
          ))}
        </div>
        <form onSubmit={next}>
          {step === 1 && (
            <>
              <h2>Elige tu ciclo y área</h2>
              <Field label="Ciclo académico">
                <select
                  value={choice.cycle}
                  onChange={(e) => {
                    const c = cycles.find((x) => x.slug === e.target.value);
                    edit({
                      cycle: c.slug,
                      period: c.period,
                      area: c.areas[0],
                      groupId: 0,
                    });
                  }}
                >
                  {cycles.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Área de preparación">
                <select
                  value={choice.area}
                  onChange={(e) => edit({ area: e.target.value })}
                >
                  {cycle.areas.map((a) => (
                    <option key={a}>{a}</option>
                  ))}
                </select>
              </Field>
              <div className="pair">
                <Field
                  label="Carrera (opcional)"
                  value={choice.career}
                  onChange={(e) => edit({ career: e.target.value })}
                />
                <Field
                  label="Universidad (opcional)"
                  value={choice.university}
                  onChange={(e) => edit({ university: e.target.value })}
                />
              </div>
            </>
          )}
          {step === 2 && (
            <>
              <h2>Selecciona tu grupo</h2>
              {cycle.groups.map((g) => (
                <label className="choice" key={g.id}>
                  <input
                    type="radio"
                    required
                    checked={choice.groupId === g.id}
                    disabled={!g.available}
                    onChange={() => edit({ groupId: g.id })}
                    name="group"
                  />
                  <div>
                    <b>
                      {g.name} · {g.shift}
                    </b>
                    <p>
                      {g.campus.name} · {g.room}
                    </p>
                    <small>{groupTime(g)}</small>
                  </div>
                  <span className="badge">{g.available} libres</span>
                </label>
              ))}
            </>
          )}
          {step === 3 && (
            <>
              <h2>Revisa tu reserva</h2>
              <p>
                {group?.campus.name} · {group?.room}
              </p>
              <p>{group && groupTime(group)}</p>
              <p>
                Inicio de clases el {date(cycle.start)}. La reserva dura hasta
                48 horas, dentro del plazo de admisión del ciclo.
              </p>
              <label className="check">
                <input
                  type="checkbox"
                  required
                  checked={accepted}
                  onChange={(e) => setAccepted(e.target.checked)}
                />{" "}
                He revisado el grupo, el importe y las condiciones de matrícula.
              </label>
            </>
          )}
          {message && <Notice error>{message}</Notice>}
          <div className="hero-actions">
            {step > 1 && (
              <button
                type="button"
                className="btn outline"
                onClick={() => setStep(step - 1)}
              >
                Atrás
              </button>
            )}
            <button className="btn blue" disabled={busy}>
              {busy
                ? "Guardando…"
                : step === 3
                  ? "Reservar vacante"
                  : "Guardar y continuar"}
            </button>
          </div>
        </form>
      </section>
      <aside className="card fee">
        <div className="kicker">Resumen de matrícula</div>
        <h2>{cycle.name}</h2>
        <p>{choice.area}</p>
        <p>{group ? group.name + " · " + group.shift : "Grupo por elegir"}</p>
        <div className="spread">
          <span>Matrícula</span>
          <b>{money(cycle.fee)}</b>
        </div>
        <div className="spread">
          <span>Precio por {cycle.priceUnit}</span>
          <b>{money(cycle.tuition)}</b>
        </div>
      </aside>
    </div>
  );
}
function Staff({ user }) {
  const teacher = user.role === "DOCENTE";
  const { data, error } = useResource(
    teacher ? "/docente/agenda" : "/gestion/panel",
  );
  if (!data) return <Loading error={error} />;
  const groups = teacher ? data : data.groups;
  return (
    <>
      <section className="card">
        <h2>
          {teacher ? <CalendarDays /> : <UsersRound />}{" "}
          {teacher ? "Mi horario" : "Grupos y vacantes"}
        </h2>
        {!groups.length && <p>Todavía no hay grupos asignados.</p>}
        {groups.map((g) => (
          <div className="group-detail" key={g.id}>
            <div>
              <b>
                {g.cycle.name} · {g.name}
              </b>
              <p>
                {g.campus.name} · {g.room}
              </p>
              <small>{groupTime(g)}</small>
            </div>
            {!teacher && (
              <span className="badge available">
                {Math.min(g.capacity, g.roomCapacity) - g._count.reservations}{" "}
                libres
              </span>
            )}
          </div>
        ))}
      </section>
      {user.role === "ADMINISTRADOR" && <Team />}
      {!teacher && user.role !== "COORDINADOR_ACADEMICO" && (
        <section className="card">
          <h2>Consultas de admisión</h2>
          {!data.inquiries.length && <p>Aún no hay consultas en tu ámbito.</p>}
          {data.inquiries.map((i) => (
            <article key={i.id} className="enrollment">
              <span className="badge">{i.state}</span>
              <h3>{i.name}</h3>
              <p>{i.message}</p>
              <small>
                {i.email} · {i.phone}
              </small>
            </article>
          ))}
        </section>
      )}
    </>
  );
}
