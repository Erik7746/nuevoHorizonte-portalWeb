import { useState } from "react";
import { Link, useLocation, useNavigate, useParams, useSearchParams } from "react-router";
import {
  ArrowLeft, ArrowRight, BookOpen, ChevronLeft, ChevronRight, ClipboardList, History, Search, UserPlus, UsersRound,
} from "lucide-react";
import { api, date, localTime, money, useResource } from "./api.js";
import { Field, Notice } from "./layout.jsx";
import "./admin-admissions.css";

const studentsPath = "/gestion/estudiantes";
const enrollmentsPath = "/gestion/matriculas";
const enrollmentStates = {
  RESERVADA: "Reservada",
  CONFIRMADA: "Confirmada",
  VENCIDA: "Vencida",
  ANULADA: "Anulada",
};
const paymentStates = {
  PENDIENTE: "Pendiente",
  PAGADO: "Pagado",
  RECHAZADO: "Rechazado",
  VENCIDO: "Vencido",
  ANULADO: "Anulado",
};

function amount(payment) {
  return payment ? money(payment.amount) : "Sin cargo";
}

function studentName(student) {
  return student.name + " " + student.surname;
}

function EnrollmentBadge({ state }) {
  return <span className={`badge admin-badge admin-state-${state.toLowerCase()}`}>{enrollmentStates[state] ?? state}</span>;
}

function VerificationBadge({ student }) {
  const label = student.accessEnabled
    ? student.verifiedAt ? "Correo verificado" : "Acceso habilitado"
    : !student.enabled ? "Cuenta deshabilitada" : student.needsInvitation ? "Activación pendiente" : "Correo por verificar";
  return (
    <span className={`badge admin-badge ${student.accessEnabled ? "admin-state-confirmada" : "admin-state-reservada"}`}>
      {label}
    </span>
  );
}

function ResourceState({ resource, loading, retry }) {
  if (resource.data) return null;
  return (
    <div className="admin-resource-state">
      <Notice error={!!resource.error}>{resource.error?.message ?? loading}</Notice>
      {resource.error && <button className="btn outline small" type="button" onClick={retry}>Volver a cargar</button>}
    </div>
  );
}

function BackLink({ fallback, children }) {
  const { state } = useLocation();
  const from = typeof state?.from === "string" && (state.from === fallback || state.from.startsWith(fallback + "?"))
    ? state.from : fallback;
  return <Link className="textlink admin-back" to={from}><ArrowLeft size={17} aria-hidden="true" />{children}</Link>;
}

function ListSearch({ params, setParams, label, children, preserved = [] }) {
  const hasFilters = Array.from(params.keys()).some((key) => key !== "page" && !preserved.includes(key));
  return (
    <form className="admin-search" key={params.toString()} onSubmit={(event) => {
      event.preventDefault();
      const next = new URLSearchParams();
      for (const [key, value] of new FormData(event.currentTarget)) {
        if (value.trim()) next.set(key, value.trim());
      }
      for (const key of preserved) {
        if (params.has(key)) next.set(key, params.get(key));
      }
      setParams(next);
    }}>
      <Field label={label} name="q" type="search" placeholder="Escribe para buscar" maxLength={120}
        defaultValue={params.get("q") ?? ""} />
      {children}
      <div className="admin-search-actions">
        <button className="btn blue small" type="submit"><Search size={16} aria-hidden="true" />Buscar</button>
        {hasFilters && (
          <button type="button" className="textlink" onClick={() => {
            const next = new URLSearchParams();
            for (const key of preserved) {
              if (params.has(key)) next.set(key, params.get(key));
            }
            setParams(next);
          }}>Limpiar</button>
        )}
      </div>
    </form>
  );
}

function Pager({ list, params, setParams }) {
  if (!list.total) return null;
  const pages = Math.ceil(list.total / list.pageSize);
  const start = (list.page - 1) * list.pageSize + 1;
  const finish = Math.min(list.page * list.pageSize, list.total);
  function go(page) {
    const next = new URLSearchParams(params);
    if (page === 1) next.delete("page");
    else next.set("page", page);
    setParams(next);
  }
  return (
    <nav className="admin-pager" aria-label="Paginación">
      <p>{start}–{finish} de {list.total}</p>
      {pages > 1 && (
        <div className="admin-pager-buttons">
          <button type="button" className="btn outline small admin-icon-btn" aria-label="Página anterior"
            onClick={() => go(list.page - 1)} disabled={list.page <= 1}>
            <ChevronLeft size={17} aria-hidden="true" />
          </button>
          <span>Página {list.page} de {pages}</span>
          <button type="button" className="btn outline small admin-icon-btn" aria-label="Página siguiente"
            onClick={() => go(list.page + 1)} disabled={list.page >= pages}>
            <ChevronRight size={17} aria-hidden="true" />
          </button>
        </div>
      )}
    </nav>
  );
}

function EmptyResults({ children, list, params, setParams }) {
  return (
    <div className="admin-resource-state">
      <Notice>{children}</Notice>
      {list.total > 0 && list.page > 1 && (
        <button className="btn outline small" type="button" onClick={() => {
          const next = new URLSearchParams(params);
          next.delete("page");
          setParams(next);
        }}>Volver a la primera página</button>
      )}
    </div>
  );
}

export function AdminEnrollments() {
  const { id } = useParams();
  return id ? <EnrollmentProfile id={id} /> : <EnrollmentList />;
}

function EnrollmentList() {
  const [params, setParams] = useSearchParams();
  const [revision, setRevision] = useState(0);
  const { pathname, search } = useLocation();
  const resource = useResource(enrollmentsPath + "?" + params.toString(), revision);
  const list = resource.data;
  const queryStudent = params.get("estudiante");
  return (
    <section className="card admin-admissions" aria-labelledby="admin-enrollments-title">
      <div className="admin-admissions-heading">
        <div>
          <h2 id="admin-enrollments-title"><ClipboardList size={22} aria-hidden="true" />Matrículas</h2>
          <p>Consulta las reservas, el estado de pago y el historial de cada matrícula.</p>
        </div>
      </div>
      {queryStudent && (
        <div className="admin-filter-note">
          <p>Mostrando las matrículas del estudiante seleccionado.</p>
          <Link className="textlink" to={enrollmentsPath}>Ver todas las matrículas</Link>
        </div>
      )}
      {list && (
        <ListSearch params={params} setParams={setParams} label="Código, DNI o estudiante" preserved={["estudiante"]}>
          {list.campuses.length > 1 && (
            <Field label="Sede">
              <select name="sede" defaultValue={params.get("sede") ?? ""}>
                <option value="">Todas</option>
                {list.campuses.map((campus) => <option value={campus.id} key={campus.id}>{campus.name}</option>)}
              </select>
            </Field>
          )}
          <Field label="Ciclo">
            <select name="ciclo" defaultValue={params.get("ciclo") ?? ""}>
              <option value="">Todos</option>
              {list.cycles.map((cycle) => <option value={cycle.slug} key={cycle.slug}>{cycle.name}</option>)}
            </select>
          </Field>
          <Field label="Estado">
            <select name="estado" defaultValue={params.get("estado") ?? ""}>
              <option value="">Todos</option>
              {Object.entries(enrollmentStates).map(([key, value]) => <option value={key} key={key}>{value}</option>)}
            </select>
          </Field>
        </ListSearch>
      )}
      <ResourceState resource={resource} loading="Cargando matrículas…" retry={() => setRevision((value) => value + 1)} />
      {resource.error && search && <Link className="textlink" to={enrollmentsPath}>Quitar filtros</Link>}
      {list?.items.length ? (
        <>
          <div className="admin-table-scroll" role="region" aria-label="Listado de matrículas" tabIndex={0}>
            <table className="admin-admissions-table">
              <thead>
                <tr><th scope="col">Estudiante</th><th scope="col">Ciclo y grupo</th><th scope="col">Estado</th><th scope="col">Registro</th><th scope="col"><span className="admin-visually-hidden">Acción</span></th></tr>
              </thead>
              <tbody>
                {list.items.map((entry) => (
                  <tr key={entry.id}>
                    <th scope="row">
                      {studentName(entry.user)}
                      <small>{entry.user.dni ? `DNI ${entry.user.dni}` : "DNI sin registrar"}</small>
                    </th>
                    <td>{entry.group.cycle.name}<small>{entry.group.name} · {entry.group.campus.name}</small></td>
                    <td>
                      <EnrollmentBadge state={entry.state} />
                      {entry.payment && <small>{amount(entry.payment)} · {paymentStates[entry.payment.state] ?? entry.payment.state}</small>}
                    </td>
                    <td>{localTime(entry.createdAt)}</td>
                    <td className="admin-table-action">
                      <Link className="textlink" to={enrollmentsPath + "/" + entry.id} state={{ from: pathname + search }}
                        aria-label={`Ver matrícula de ${studentName(entry.user)} en ${entry.group.cycle.name}`}>
                        Ver historial <ArrowRight size={16} aria-hidden="true" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pager list={list} params={params} setParams={setParams} />
        </>
      ) : list && <EmptyResults list={list} params={params} setParams={setParams}>No hay matrículas que coincidan con los filtros.</EmptyResults>}
    </section>
  );
}

function EnrollmentProfile({ id }) {
  const [revision, setRevision] = useState(0);
  const resource = useResource(enrollmentsPath + "/" + encodeURIComponent(id), revision);
  const entry = resource.data;
  return (
    <section className="card admin-admissions" aria-labelledby="admin-enrollment-title">
      <BackLink fallback={enrollmentsPath}>Volver a matrículas</BackLink>
      <div className="admin-admissions-heading">
        <div>
          <h2 id="admin-enrollment-title"><ClipboardList size={22} aria-hidden="true" />Detalle de matrícula</h2>
          {entry && <p className="admin-record-code">Código {entry.id}</p>}
        </div>
        {entry && <EnrollmentBadge state={entry.state} />}
      </div>
      <ResourceState resource={resource} loading="Cargando matrícula…" retry={() => setRevision((value) => value + 1)} />
      {entry && (
        <>
          <dl className="admin-detail-grid">
            <div>
              <dt>Estudiante</dt>
              <dd>
                <Link className="textlink" to={studentsPath + "/" + entry.user.id}>{studentName(entry.user)}</Link>
                {entry.user.dni && <small>DNI {entry.user.dni}</small>}
              </dd>
            </div>
            <div><dt>Ciclo y grupo</dt><dd>{entry.group.cycle.name}<small>{entry.group.name} · {entry.group.shift}</small></dd></div>
            <div><dt>Sede</dt><dd>{entry.group.campus.name}</dd></div>
            <div><dt>Periodo</dt><dd>{entry.period}</dd></div>
            <div><dt>Área</dt><dd>{entry.area}</dd></div>
            {(entry.career || entry.university) && <div><dt>Preparación</dt><dd>{[entry.career, entry.university].filter(Boolean).join(" · ")}</dd></div>}
            <div><dt>Derecho de matrícula</dt><dd>{amount(entry.payment)}{entry.payment && <small>{paymentStates[entry.payment.state] ?? entry.payment.state}</small>}</dd></div>
            {entry.state === "RESERVADA" && <div><dt>Vencimiento de la reserva</dt><dd>{localTime(entry.expiresAt)} (Lima)</dd></div>}
          </dl>
          <section className="admin-history" aria-labelledby="admin-history-title">
            <h3 id="admin-history-title"><History size={19} aria-hidden="true" />Historial</h3>
            <ol className="admin-timeline">
              {entry.history.map((event, index) => (
                <li key={`${event.type}-${event.at}-${index}`}>
                  <strong>{event.label}</strong>
                  <span>{event.at ? localTime(event.at) + " (Lima)" : "Fecha no registrada"}</span>
                  {event.detail && <p>{event.detail}</p>}
                  {event.actor && <p>Registrado por {event.actor}</p>}
                </li>
              ))}
            </ol>
          </section>
        </>
      )}
    </section>
  );
}

export function AdminStudents() {
  const { id } = useParams();
  const { pathname } = useLocation();
  if (pathname.endsWith("/nuevo")) return <NewStudent />;
  return id ? <StudentProfile key={id} id={id} /> : <StudentsList />;
}

function StudentsList() {
  const [params, setParams] = useSearchParams();
  const [revision, setRevision] = useState(0);
  const { pathname, search } = useLocation();
  const resource = useResource(studentsPath + "?" + params.toString(), revision);
  const list = resource.data;
  return (
    <section className="card admin-admissions" aria-labelledby="admin-students-title">
      <div className="admin-admissions-heading">
        <div>
          <h2 id="admin-students-title"><UsersRound size={22} aria-hidden="true" />Estudiantes</h2>
          <p>Busca estudiantes, consulta su ficha o registra un alta asistida.</p>
        </div>
        <Link className="btn blue" to={studentsPath + "/nuevo"} state={{ from: pathname + search }}>
          <UserPlus size={18} aria-hidden="true" />Registrar estudiante
        </Link>
      </div>
      {list && (
        <ListSearch params={params} setParams={setParams} label="DNI, nombre o correo">
          {list.campuses.length > 1 && (
            <Field label="Sede">
              <select name="campusId" defaultValue={params.get("campusId") ?? ""}>
                <option value="">Todas</option>
                {list.campuses.map((campus) => <option key={campus.id} value={campus.id}>{campus.name}</option>)}
              </select>
            </Field>
          )}
        </ListSearch>
      )}
      <ResourceState resource={resource} loading="Cargando estudiantes…" retry={() => setRevision((value) => value + 1)} />
      {resource.error && search && <Link className="textlink" to={studentsPath}>Quitar filtros</Link>}
      {list?.students.length ? (
        <>
          <div className="admin-table-scroll" role="region" aria-label="Directorio de estudiantes" tabIndex={0}>
            <table className="admin-admissions-table">
              <thead>
                <tr><th scope="col">Estudiante</th><th scope="col">Contacto</th><th scope="col">Sede de registro</th><th scope="col">Acceso</th><th scope="col"><span className="admin-visually-hidden">Acción</span></th></tr>
              </thead>
              <tbody>
                {list.students.map((student) => (
                  <tr key={student.id}>
                    <th scope="row">
                      {studentName(student)}
                      <small>{student.dni ? `DNI ${student.dni}` : "DNI sin registrar"}</small>
                    </th>
                    <td>{student.email}{student.phone && <small>{student.phone}</small>}</td>
                    <td>{student.admissionCampus?.name ?? "Registro web"}</td>
                    <td><VerificationBadge student={student} /></td>
                    <td className="admin-table-action">
                      <Link className="textlink" to={studentsPath + "/" + student.id} state={{ from: pathname + search }}
                        aria-label={`Ver ficha de ${studentName(student)}`}>
                        Ver ficha <ArrowRight size={16} aria-hidden="true" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pager list={list} params={params} setParams={setParams} />
        </>
      ) : list && <EmptyResults list={list} params={params} setParams={setParams}>No hay estudiantes que coincidan con la búsqueda.</EmptyResults>}
    </section>
  );
}

function NewStudent() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const [revision, setRevision] = useState(0);
  const resource = useResource(studentsPath + "?page=1", revision);
  const campuses = resource.data?.campuses;
  function record(student) {
    navigate(studentsPath + "/" + student.id, {
      replace: true,
      state: {
        from: state?.from,
        created: student.invitationSent ? "Estudiante registrado. Se envió el enlace de activación." :
          "Estudiante registrado. Puedes reenviar el enlace de activación desde su ficha.",
      },
    });
  }
  return (
    <section className="card admin-admissions" aria-labelledby="admin-new-student-title">
      <BackLink fallback={studentsPath}>Volver a estudiantes</BackLink>
      <div className="admin-admissions-heading">
        <div>
          <h2 id="admin-new-student-title"><UserPlus size={22} aria-hidden="true" />Registrar estudiante</h2>
          <p>El estudiante recibirá por correo un enlace para activar su cuenta y crear su contraseña.</p>
        </div>
      </div>
      <ResourceState resource={resource} loading="Cargando sedes…" retry={() => setRevision((value) => value + 1)} />
      {campuses && (campuses.length ? (
        <StudentForm campuses={campuses} onSaved={record} />
      ) : <Notice>Tu cuenta no tiene una sede activa para registrar estudiantes.</Notice>)}
    </section>
  );
}

function StudentProfile({ id }) {
  const { state } = useLocation();
  const [revision, setRevision] = useState(0);
  const [editing, setEditing] = useState(false);
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState(() => state?.created ? { text: state.created } : null);
  const endpoint = studentsPath + "/" + encodeURIComponent(id);
  const resource = useResource(endpoint, revision);
  const student = resource.data;
  const reload = () => setRevision((value) => value + 1);

  async function resend() {
    if (sending) return;
    setSending(true);
    setNotice(null);
    try {
      const result = await api(endpoint + "/invitacion", { method: "POST" });
      setNotice(result.invitationSent ? { text: "Se envió un nuevo enlace de activación." } : {
        text: "El correo de activación no se pudo enviar. Puedes reintentar.", error: true,
      });
    } catch (error) {
      setNotice({ text: error.message, error: true });
    } finally {
      setSending(false);
    }
  }
  function saved(updated) {
    setEditing(false);
    const messages = ["Ficha actualizada."];
    if (updated.invitationSent === true) messages.push("Se envió un enlace de activación al nuevo correo.");
    if (updated.invitationSent === false) messages.push("Puedes reenviar el enlace de activación desde aquí.");
    if (updated.guardianInvitationSent === true) messages.push("Se envió la solicitud de autorización al apoderado.");
    if (updated.guardianInvitationSent === false) messages.push("El enlace al apoderado está pendiente de envío.");
    setNotice({ text: messages.join(" ") });
    reload();
  }
  return (
    <section className="card admin-admissions" aria-labelledby="admin-student-title">
      <BackLink fallback={studentsPath}>Volver a estudiantes</BackLink>
      <div className="admin-admissions-heading">
        <div>
          <h2 id="admin-student-title"><UsersRound size={22} aria-hidden="true" />{student ? studentName(student) : "Ficha del estudiante"}</h2>
          {student && <VerificationBadge student={student} />}
        </div>
        {student && !editing && student.editable && (
          <button className="btn blue" type="button" onClick={() => { setNotice(null); setEditing(true); }}>Editar ficha</button>
        )}
      </div>
      {notice && <Notice error={notice.error}>{notice.text}</Notice>}
      <ResourceState resource={resource} loading="Cargando ficha…" retry={reload} />
      {student && (editing ? (
        <StudentForm student={student} onSaved={saved} onCancel={() => setEditing(false)} />
      ) : (
        <>
          <dl className="admin-detail-grid">
            <div><dt>DNI</dt><dd>{student.dni ?? "Sin registrar"}</dd></div>
            <div><dt>Correo</dt><dd>{student.email}</dd></div>
            <div><dt>Celular</dt><dd>{student.phone ?? "Sin registrar"}</dd></div>
            <div><dt>Fecha de nacimiento</dt><dd>{student.birthday ? date(student.birthday) : "Sin registrar"}</dd></div>
            <div><dt>Colegio de procedencia</dt><dd>{student.school ?? "Sin registrar"}</dd></div>
            <div><dt>Sede de registro</dt><dd>{student.admissionCampus?.name ?? "Registro web"}</dd></div>
            <div><dt>Fecha de registro</dt><dd>{localTime(student.createdAt)} (Lima)</dd></div>
          </dl>
          {student.guardianName && (
            <section className="admin-guardian" aria-labelledby="admin-guardian-title">
              <h3 id="admin-guardian-title">Apoderado</h3>
              <dl className="admin-detail-grid">
                <div><dt>Nombre</dt><dd>{student.guardianName}</dd></div>
                <div><dt>Vínculo</dt><dd>{student.guardianRelation ?? "Sin registrar"}</dd></div>
                <div><dt>Correo</dt><dd>{student.guardianEmail ?? "Sin registrar"}</dd></div>
                <div><dt>Celular</dt><dd>{student.guardianPhone ?? "Sin registrar"}</dd></div>
                <div><dt>Autorización</dt><dd>{student.guardianApprovedAt ? "Confirmada" : "Pendiente"}</dd></div>
              </dl>
            </section>
          )}
          <div className="admin-profile-actions">
            <Link className="btn outline" to={`${enrollmentsPath}?estudiante=${encodeURIComponent(student.id)}`}>
              <BookOpen size={17} aria-hidden="true" />Ver matrículas
            </Link>
            {student.needsInvitation && (
              <button className="btn outline" type="button" onClick={resend} disabled={sending} aria-busy={sending}>
                {sending ? "Enviando…" : "Reenviar enlace de activación"}
              </button>
            )}
          </div>
          {student.revisions?.length > 0 && (
            <section className="admin-history" aria-labelledby="admin-revisions-title">
              <h3 id="admin-revisions-title"><History size={19} aria-hidden="true" />Correcciones de datos</h3>
              <ol className="admin-timeline">
                {student.revisions.map((revision) => (
                  <li key={revision.id}>
                    <strong>{revision.fields.map((key) => fieldLabels[key]).filter(Boolean).join(" · ")}</strong>
                    <span>{localTime(revision.createdAt)} (Lima)</span>
                    <p>{revision.reason}</p>
                    {revision.actor && <p>Registrado por {studentName(revision.actor)}</p>}
                  </li>
                ))}
              </ol>
            </section>
          )}
        </>
      ))}
    </section>
  );
}

const guardianKeys = ["guardianName", "guardianRelation", "guardianEmail", "guardianPhone"];
const identityKeys = ["name", "surname", "dni", "email", "birthday", ...guardianKeys];
const fieldKeys = [...identityKeys, "phone", "school"];
const fieldLabels = {
  name: "Nombres",
  surname: "Apellidos",
  dni: "DNI",
  email: "Correo electrónico",
  birthday: "Fecha de nacimiento",
  phone: "Celular",
  school: "Colegio de procedencia",
  guardianName: "Nombre del apoderado",
  guardianRelation: "Vínculo con el estudiante",
  guardianEmail: "Correo del apoderado",
  guardianPhone: "Celular del apoderado",
};

function studentFields(student) {
  return Object.fromEntries(fieldKeys.map((key) => [key, key === "birthday"
    ? student?.birthday?.slice(0, 10) ?? ""
    : student?.[key] ?? ""]));
}

function isMinor(birthday) {
  if (!birthday) return false;
  const adulthood = new Date(birthday + "T00:00:00Z");
  adulthood.setUTCFullYear(adulthood.getUTCFullYear() + 18);
  return adulthood > new Date(Date.now() - 5 * 3600000);
}

function StudentForm({ student, campuses = [], onSaved, onCancel }) {
  const [values, setValues] = useState(() => studentFields(student));
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const previous = studentFields(student);
  const guardRequired = isMinor(values.birthday);
  const showGuardian = guardRequired || guardianKeys.some((key) => previous[key]);
  const changes = Object.fromEntries(fieldKeys.filter((key) => (!student || values[key].trim() !== previous[key]) &&
    (showGuardian || !guardianKeys.includes(key))).map((key) => [key, values[key].trim()]));
  const asksReason = Boolean(student && identityKeys.some((key) => Object.hasOwn(changes, key)));
  const yesterday = new Date(Date.now() - 29 * 3600000).toISOString().slice(0, 10);

  function input(key, settings = {}) {
    return <Field name={key} label={fieldLabels[key]} value={values[key]} maxLength={120} onChange={(event) => {
      setValues((current) => ({ ...current, [key]: event.target.value }));
    }} {...settings} />;
  }

  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const form = new FormData(event.currentTarget);
    const body = { ...changes };
    if (student) {
      if (asksReason) body.reason = form.get("reason");
    } else {
      body.campusId = form.get("campusId");
    }
    setBusy(true);
    setError("");
    try {
      const saved = await api(student ? studentsPath + "/" + student.id : studentsPath, {
        method: student ? "PATCH" : "POST",
        body,
      });
      onSaved(saved);
    } catch (failure) {
      setError(failure.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="admin-student-form" onSubmit={submit} aria-busy={busy}>
      <fieldset disabled={busy}>
        <legend>Datos del estudiante</legend>
        <div className="admin-form-grid">
          {input("name", { required: true, autoComplete: "off" })}
          {input("surname", { required: true, autoComplete: "off" })}
          {input("dni", { required: !student || Boolean(previous.dni), inputMode: "numeric", pattern: "[0-9]{8}", maxLength: 8 })}
          {input("birthday", { required: !student || Boolean(previous.birthday), type: "date", max: yesterday })}
          {input("email", { type: "email", maxLength: 254, required: true, readOnly: student && !student.emailEditable })}
          {input("phone", { type: "tel", maxLength: 25, required: !student })}
          {input("school")}
          {!student && (
            <Field label="Sede de registro">
              <select name="campusId" defaultValue={campuses.length === 1 ? campuses[0].id : ""} required>
                {campuses.length > 1 && <option value="">Selecciona una sede</option>}
                {campuses.map((campus) => <option key={campus.id} value={campus.id}>{campus.name}</option>)}
              </select>
            </Field>
          )}
        </div>
        {student && !student.emailEditable && <small>El correo de la cuenta se conserva en la ficha.</small>}
      </fieldset>
      {showGuardian && (
        <fieldset disabled={busy}>
          <legend>Apoderado</legend>
          <div className="admin-form-grid">
            {input("guardianName", { required: guardRequired })}
            {input("guardianRelation", { required: guardRequired })}
            {input("guardianEmail", { type: "email", maxLength: 254, required: guardRequired })}
            {input("guardianPhone", { type: "tel", maxLength: 25, required: guardRequired })}
          </div>
        </fieldset>
      )}
      {asksReason && (
        <Field label="Motivo de la corrección">
          <textarea name="reason" rows={3} maxLength={300} required disabled={busy}
            placeholder="Indica por qué se corrigen los datos de identidad o del apoderado." />
        </Field>
      )}
      {error && <Notice error>{error}</Notice>}
      <div className="admin-profile-actions">
        <button className="btn blue" type="submit" disabled={busy || (student && !Object.keys(changes).length)}>
          {busy ? "Guardando…" : student ? "Guardar cambios" : "Registrar y enviar activación"}
        </button>
        {onCancel ? <button className="btn outline" type="button" onClick={onCancel} disabled={busy}>Cancelar</button>
          : <Link className="btn outline" to={studentsPath}>Cancelar</Link>}
      </div>
    </form>
  );
}
