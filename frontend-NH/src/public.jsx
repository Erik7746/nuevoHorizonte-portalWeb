import { useEffect, useState } from "react";
import { Link, useLocation, useParams, useSearchParams } from "react-router";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  GraduationCap,
  Layers,
  MapPin,
  Clock,
  Search,
  SlidersHorizontal,
  Building2,
  Compass,
  Calculator,
  HeartPulse,
  Landmark,
  CheckCircle2,
} from "lucide-react";
import { api, date, groupTime, money, useResource } from "./api.js";
import { PageIntro, Loading, Field, Notice } from "./layout.jsx";

const symbols = [GraduationCap, BookOpen, CalendarDays, Layers];
const areas = [
  ["Ingenierías", Calculator],
  ["Ciencias de la Salud", HeartPulse],
  ["Sociales y Humanidades", Landmark],
];
function Badge({ cycle }) {
  return (
    <span
      className={
        "badge " + (cycle.status === "Matrícula abierta" ? "available" : "")
      }
    >
      <i />
      {cycle.status === "Matrícula abierta"
        ? cycle.available + " vacantes"
        : cycle.status}
    </span>
  );
}
function CycleCard({ cycle }) {
  const Icon = symbols[cycle.rank % symbols.length];
  return (
    <article className="card cycle-card">
      <div className="spread">
        <span className="icon-tile">
          <Icon size={23} />
        </span>
        <Badge cycle={cycle} />
      </div>
      <h3>
        <Link to={"/ciclos/" + cycle.slug}>{cycle.name}</Link>
      </h3>
      <div className="meta">
        <Clock size={14} />
        {cycle.weeks} semanas
      </div>
      <p>{cycle.summary}</p>
      <div className="card-price">
        <small>Desde</small>
        <strong>{money(cycle.tuition)}</strong>
        <span> / {cycle.priceUnit}</span>
      </div>
      <Link className="btn pale wide" to={"/ciclos/" + cycle.slug}>
        Ver detalle y horarios <ArrowRight size={15} />
      </Link>
    </article>
  );
}
export function Home() {
  const { data, error } = useResource("/publico/inicio", 0, 30000);
  const cycle =
    data?.cycles.find((c) => c.status === "Matrícula abierta") ||
    data?.cycles[0];
  return (
    <>
      <section className="hero">
        <div className="sun-art" aria-hidden="true">
          {["sol-grande", "sol-medio", "anillo-uno", "anillo-dos"].map((s) => (
            <img className={s} src={"/brand/" + s + ".svg"} key={s} alt="" />
          ))}
        </div>
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <span className="hero-label">
              <img src="/brand/punto.svg" alt="" />
              {cycle?.status === "Matrícula abierta"
                ? "Matrículas abiertas · " + cycle.period
                : "Academia preuniversitaria"}
            </span>
            <h1>Tu ingreso a la universidad empieza en un nuevo horizonte</h1>
            <p>
              Consulta ciclos, cursos, horarios y vacantes en tiempo real, y
              reserva tu vacante desde la intranet.
            </p>
            <div className="hero-actions">
              <Link className="btn gold" to="/ciclos">
                Matricúlate ahora <img src="/brand/flecha.svg" alt="" />
              </Link>
              <Link className="btn white" to="/ciclos">
                Ver ciclos y horarios
              </Link>
            </div>
            <div className="numbers">
              <div>
                <b>18</b>
                <small>años formando ingresantes</small>
              </div>
              <div>
                <b>+3 500</b>
                <small>ingresantes a universidades</small>
              </div>
              <div>
                <b>{data?.cycles.length ?? "—"}</b>
                <small>ciclos académicos</small>
              </div>
            </div>
          </div>
          <aside className="vacancy">
            <div className="kicker">Vacantes en tiempo real</div>
            {cycle ? (
              <>
                <div className="spread vacancy-title">
                  <h2>{cycle.name}</h2>
                  <span className="badge available">{cycle.status}</span>
                </div>
                {cycle.groups.slice(0, 3).map((g) => (
                  <div className="group" key={g.id}>
                    <div className="spread">
                      <strong>
                        {g.name} · {g.shift}
                      </strong>
                      <span className="badge">
                        <img
                          src={
                            "/brand/" +
                            (g.available === 0
                              ? "rojo"
                              : g.available <= g.capacity * 0.1
                                ? "ambar"
                                : "verde") +
                            ".svg"
                          }
                          alt=""
                        />
                        {g.available ? g.available + " vacantes" : "Agotado"}
                      </span>
                    </div>
                    <small>
                      {g.campus.name} · {groupTime(g)}
                    </small>
                    <progress
                      value={g.available}
                      max={g.capacity}
                      aria-label={"Plazas libres en " + g.name}
                    />
                  </div>
                ))}
                <Link
                  to={"/ciclos/" + cycle.slug + "#grupos"}
                  className="btn blue wide"
                >
                  Elegir mi grupo <img src="/brand/flecha-clara.svg" alt="" />
                </Link>
              </>
            ) : (
              <Notice error={!!error}>
                {error?.message ||
                  (data ? "No hay ciclos publicados." : "Consultando grupos…")}
              </Notice>
            )}
          </aside>
        </div>
      </section>
      <section className="wrap section">
        <div className="section-title">
          <div>
            <div className="kicker">Nuestros ciclos</div>
            <h2>Elige el ciclo que se adapta a tu meta</h2>
            <p>
              Todos los ciclos incluyen materiales, simulacros y seguimiento
              académico.
            </p>
          </div>
          <Link className="btn outline small" to="/ciclos">
            Ver toda la oferta <ArrowRight size={15} />
          </Link>
        </div>
        <div className="cards">
          {data?.cycles.map((c) => (
            <CycleCard key={c.slug} cycle={c} />
          ))}
        </div>
      </section>
      <section className="steps-band">
        <div className="wrap section">
          <div className="center">
            <div className="kicker">Matrícula en línea</div>
            <h2>Cómo reservar tu vacante</h2>
          </div>
          <div className="steps">
            {[
              ["Crea tu cuenta", "Registra tu DNI y crea tu contraseña."],
              ["Elige ciclo y área", "Encuentra el programa para tu carrera."],
              ["Selecciona tu grupo", "Revisa los turnos y las vacantes."],
              ["Reserva tu vacante", "Confirma tu grupo y revisa el importe."],
            ].map(([title, desc], i) => (
              <div key={title}>
                <b>{i + 1}</b>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap section">
        <div className="kicker">Programas por área</div>
        <h2>Cursos organizados según tu carrera</h2>
        <div className="three">
          {areas.map(([a, Icon]) => (
            <Link
              to={"/ciclos?area=" + encodeURIComponent(a)}
              className="card area"
              key={a}
            >
              <span className="icon-tile">
                <Icon />
              </span>
              <h3>{a}</h3>
              <ArrowRight size={16} />
            </Link>
          ))}
        </div>
      </section>
      <section className="wrap section sites-block">
        <h2>{data?.campuses.length === 1 ? "Conoce nuestra sede" : "Conoce nuestras sedes"}</h2>
        <CampusCards campuses={data?.campuses || []} />
      </section>
    </>
  );
}
function CampusCards({ campuses }) {
  return (
    <div className="three">
      {campuses.map((s) => (
        <article key={s.id} className="card">
          <span className="icon-tile">
            <Building2 />
          </span>
          <h3>{s.name}</h3>
          <p className="meta">
            <MapPin size={16} />
            {s.address}
          </p>
          <p>{s.hours}</p>
          <Link className="textlink" to={"/ciclos?sede=" + s.id}>
            Ver ciclos <ArrowRight size={15} />
          </Link>
        </article>
      ))}
    </div>
  );
}
export function Campuses() {
  const { data, error } = useResource("/publico/sedes");
  return (
    <>
      <PageIntro label="Academia" title={data?.length === 1 ? "Nuestra sede" : "Nuestras sedes"}>
        Consulta los horarios de atención y la oferta académica.
      </PageIntro>
      {data ? (
        <section className="wrap section">
          <CampusCards campuses={data} />
        </section>
      ) : (
        <Loading error={error} />
      )}
    </>
  );
}
export function Catalog() {
  const { data, error } = useResource("/publico/inicio", 0, 30000);
  const [params, setParams] = useSearchParams();
  const value = (k) => params.get(k) || "";
  const selectedCampus = data?.campuses.find(({ id }) => id === value("sede"));
  function change(k, v) {
    const copy = new URLSearchParams(params);
    if (v) copy.set(k, v);
    else copy.delete(k);
    setParams(copy, { replace: true });
  }
  const filters = data
    ? [
        ...(data.campuses.length > 1 ? [["sede", "Sede", data.campuses.map((s) => [s.id, s.name])]] : []),
        [
          "area",
          "Área",
          [...new Set(data.cycles.flatMap((c) => c.areas))].map((s) => [s, s]),
        ],
        [
          "turno",
          "Turno",
          [
            ...new Set(
              data.cycles.flatMap((c) => c.groups.map((g) => g.shift)),
            ),
          ].map((s) => [s, s]),
        ],
        [
          "periodo",
          "Periodo",
          [...new Set(data.cycles.map((c) => c.period))].map((s) => [s, s]),
        ],
        [
          "duracion",
          "Duración",
          [...new Set(data.cycles.map((c) => String(c.weeks)))].map((s) => [
            s,
            s + " semanas",
          ]),
        ],
        [
          "universidad",
          "Universidad",
          [...new Set(data.cycles.flatMap((c) => c.universities))].map((s) => [
            s,
            s,
          ]),
        ],
      ]
    : [];
  const matches = data?.cycles
    .filter(
      (c) =>
        c.name.toLowerCase().includes(value("q").toLowerCase()) &&
        (!value("area") || c.areas.includes(value("area"))) &&
        (!value("periodo") || c.period === value("periodo")) &&
        (!value("duracion") || String(c.weeks) === value("duracion")) &&
        (!value("universidad") ||
          c.universities.includes(value("universidad"))) &&
        c.groups.some(
          (g) =>
            (!selectedCampus || g.campusId === selectedCampus.id) &&
            (!value("turno") || g.shift === value("turno")) &&
            (!value("vacantes") ||
              (g.available > 0 && c.status === "Matrícula abierta")),
        ),
    )
    .sort((a, b) => a.start.localeCompare(b.start));
  return (
    <>
      <PageIntro label="Admisión" title="Oferta académica">
        Compara los ciclos, horarios y vacantes para elegir tu preparación.
      </PageIntro>
      {!data ? (
        <Loading error={error} />
      ) : (
        <section className="wrap section listing">
          <aside className="card filters">
            <h3>
              <SlidersHorizontal size={18} /> Filtros
            </h3>
            {filters.map(([k, label, opts]) => (
              <Field key={k} label={label}>
                <select
                  value={value(k)}
                  onChange={(e) => change(k, e.target.value)}
                >
                  <option value="">Todos</option>
                  {opts.map(([v, n]) => (
                    <option key={v} value={v}>
                      {n}
                    </option>
                  ))}
                </select>
              </Field>
            ))}
            <label className="check">
              <input
                type="checkbox"
                checked={!!value("vacantes")}
                onChange={(e) =>
                  change("vacantes", e.target.checked ? "1" : "")
                }
              />{" "}
              Solo con vacantes
            </label>
            <button className="textlink" onClick={() => setParams({})}>
              Limpiar filtros
            </button>
          </aside>
          <div>
            <div className="search">
              <Search size={20} />
              <input
                aria-label="Buscar un ciclo"
                placeholder="Buscar un ciclo…"
                value={value("q")}
                onChange={(e) => change("q", e.target.value)}
              />
            </div>
            <p className="meta count">
              {matches.length}{" "}
              {matches.length === 1 ? "ciclo encontrado" : "ciclos encontrados"}
            </p>
            <div className="results">
              {matches.map((c) => (
                <CycleCard key={c.slug} cycle={c} />
              ))}
            </div>
            {!matches.length && (
              <Notice>Prueba con otra búsqueda o limpia los filtros.</Notice>
            )}
          </div>
        </section>
      )}
    </>
  );
}
export function Detail() {
  const { slug } = useParams();
  const { data: settings } = useResource("/auth/configuracion");
  const { data: c, error } = useResource(
    "/publico/ciclos/" + encodeURIComponent(slug),
    0,
    30000,
  );
  const { hash } = useLocation();
  const loadedSlug = c?.slug;
  useEffect(() => {
    if (loadedSlug && hash === "#grupos")
      document.getElementById("grupos")?.scrollIntoView();
  }, [loadedSlug, hash]);
  if (!c) return <Loading error={error} />;
  return (
    <>
      <PageIntro label="Oferta académica" title={c.name}>
        {c.summary}
      </PageIntro>
      <div className="wrap section detail">
        <div>
          <div className="card">
            <div className="kicker">Plan de estudios</div>
            <h2>Cursos del ciclo</h2>
            <p>
              {c.weeks} semanas · {date(c.start)} al {date(c.end)}
            </p>
            <div className="chips">
              {c.courses.map((course) => (
                <span key={course}>{course}</span>
              ))}
            </div>
            <h3>Áreas de preparación</h3>
            <p>{c.areas.join(" · ")}</p>
          </div>
          <section id="grupos" className="card">
            <h2>Grupos y horarios</h2>
            {c.groups.map((g) => (
              <div className="group-detail" key={g.id}>
                <div>
                  <strong>
                    {g.name} · {g.shift}
                  </strong>
                  <p>
                    {g.campus.name}{!g.schedules?.length && " · " + g.room}
                  </p>
                  <small>{groupTime(g)}</small>
                </div>
                <div>
                  <span className="badge available">
                    {g.available} vacantes
                  </span>
                  {c.status === "Matrícula abierta" && g.available > 0 && (
                    <Link
                      className="textlink"
                      to={
                        "/estudiante/matricula/nueva?ciclo=" +
                        slug +
                        "&grupo=" +
                        g.id
                      }
                    >
                      Elegir grupo <ArrowRight size={14} />
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </section>
        </div>
        <aside className="card fee">
          <span className="icon-tile">
            <Compass />
          </span>
          <h2>Inscripción</h2>
          <p>{c.status}</p>
          <div className="spread">
            <span>Matrícula única</span>
            <b>{money(c.fee)}</b>
          </div>
          <div className="spread">
            <span>Precio por {c.priceUnit}</span>
            <b>{money(c.tuition)}</b>
          </div>
          <h3>Requisitos</h3>
          <p>
            DNI{settings?.studentEmailVerificationRequired ? ", correo verificado" : ""} y datos de colegio. Para menores de edad se requiere autorización del apoderado.
          </p>
          {c.status === "Matrícula abierta" ? (
            <Link
              className="btn blue wide"
              to={"/estudiante/matricula/nueva?ciclo=" + slug}
            >
              Matricularme
            </Link>
          ) : (
            <Link className="btn outline wide" to="/contacto">
              Solicitar información
            </Link>
          )}
        </aside>
      </div>
    </>
  );
}
export function Contact() {
  const { data, error } = useResource("/publico/inicio");
  const [message, setMessage] = useState(""),
    [reference, setReference] = useState(""),
    [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.currentTarget));
    setBusy(true);
    setMessage("");
    try {
      const result = await api("/publico/consultas", {
        method: "POST",
        body: { ...body, consent: body.consent === "on" },
      });
      setReference(result.reference);
    } catch (err) {
      setMessage(err.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <PageIntro label="Atención al estudiante" title="Contacto e informes">
        Escríbenos para resolver tus dudas sobre ciclos, horarios o matrícula.
      </PageIntro>
      <section className="wrap section detail">
        <div className="card">
          {reference ? (
            <>
              <CheckCircle2 />
              <h2>Consulta recibida</h2>
              <p>
                Tu referencia es <b>{reference}</b>.
              </p>
            </>
          ) : (
            <form onSubmit={submit}>
              <h2>Solicita información</h2>
              <Field label="Nombres y apellidos" name="name" required />
              <div className="pair">
                <Field
                  label="Correo electrónico"
                  name="email"
                  type="email"
                  required
                />
                <Field label="Celular" name="phone" type="tel" required />
              </div>
              <div className="pair">
                <Field label="Sede de interés">
                  <select name="campusId">
                    <option value="">Sin preferencia</option>
                    {data?.campuses.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Ciclo de interés">
                  <select name="cycle">
                    <option value="">Sin preferencia</option>
                    {data?.cycles.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>
              <Field label="Mensaje">
                <textarea name="message" rows="4" maxLength="2000" required />
              </Field>
              <label className="check">
                <input name="consent" type="checkbox" required /> Autorizo el
                contacto para atender mi consulta.
              </label>
              {(message || error) && (
                <Notice error>{message || error.message}</Notice>
              )}
              <button className="btn blue" disabled={busy}>
                Enviar consulta
              </button>
            </form>
          )}
        </div>
        <aside className="card fee">
          <h2>Preguntas frecuentes</h2>
          {[
            [
              "¿Qué necesito para matricularme?",
              "Verifica tu correo y completa tu perfil con tu DNI y colegio.",
            ],
            [
              "¿Cuánto dura la reserva?",
              "Hasta 48 horas o hasta el cierre de matrícula, lo que ocurra primero.",
            ],
            [
              "¿Cuál es mi horario?",
              "Consulta los turnos y las aulas en la ficha de cada ciclo.",
            ],
          ].map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </aside>
      </section>
    </>
  );
}
