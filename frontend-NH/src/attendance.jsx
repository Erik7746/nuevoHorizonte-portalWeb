import { useEffect, useRef, useState } from "react";
import {
  CalendarDays, Check, CheckCheck, ChevronLeft, ChevronRight, ClipboardCheck, Clock3, FileCheck2, X,
} from "lucide-react";
import { api, clock, date, useResource } from "./api.js";
import { Field, Notice } from "./layout.jsx";
import "./attendance.css";

const labels = {
  PRESENTE: { name: "Presente", plural: "Presentes", icon: Check },
  TARDANZA: { name: "Tardanza", plural: "Tardanzas", icon: Clock3 },
  AUSENTE: { name: "Ausente", plural: "Ausencias", icon: X },
  JUSTIFICADA: { name: "Justificada", plural: "Justificadas", icon: FileCheck2 },
};
const statusTypes = Object.keys(labels);
const weekdays = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
const monthFormat = new Intl.DateTimeFormat("es-PE", { month: "long", year: "numeric", timeZone: "UTC" });

function limaToday() {
  return new Date(Date.now() - 5 * 3600000).toISOString().slice(0, 10);
}

function timeRange({ fromMin, untilMin }) {
  return `${clock(fromMin)}–${clock(untilMin)}`;
}

function statusClass(status) {
  return status.toLowerCase();
}

function Status({ status }) {
  const { name, icon: Icon } = labels[status];
  return <span className={`attendance-status ${statusClass(status)}`}><Icon size={15} aria-hidden="true" />{name}</span>;
}

function readState({ data, error }, empty, retry) {
  if (data) return null;
  return (
    <div className="attendance-feedback">
      <Notice error={!!error}>{error?.message ?? empty}</Notice>
      {error && <button className="btn outline small" type="button" onClick={retry}>Volver a cargar</button>}
    </div>
  );
}

function sessionState(session) {
  if (session.version) return "Registrada";
  if (session.upcoming) return "Próxima";
  return session.canEdit ? "Por registrar" : "Sin registro";
}

function sessionAction(session) {
  if (session.version && session.canEdit) return "Editar asistencia";
  return session.canEdit ? "Tomar asistencia" : "Ver clase";
}

export function TeacherAttendance() {
  const today = limaToday();
  const [day, setDay] = useState(today);
  const [open, setOpen] = useState(null);
  const [revision, setRevision] = useState(0);
  const sessions = useResource(`/docente/asistencia?fecha=${day}`, revision, 60000);
  const refresh = () => setRevision((value) => value + 1);

  function changeDate(value) {
    if (!value) return;
    setDay(value);
    setOpen(null);
  }

  function stepDate(days) {
    const next = new Date(day + "T00:00:00Z");
    next.setUTCDate(next.getUTCDate() + days);
    changeDate(next.toISOString().slice(0, 10));
  }

  return (
    <section className="card attendance" aria-labelledby="teacher-attendance-title">
      <header className="attendance-header">
        <div>
          <h2 id="teacher-attendance-title"><ClipboardCheck aria-hidden="true" /> Registro de asistencia</h2>
          <p>Elige una clase para marcar la asistencia de sus estudiantes.</p>
        </div>
        <div className="attendance-date-controls">
          <button className="btn outline small attendance-arrow" type="button" aria-label="Día anterior" onClick={() => stepDate(-1)} disabled={day === "1900-01-01"}>
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <Field label="Fecha de clase" type="date" min="1900-01-01" max="9999-12-31"
            value={day} onChange={(event) => changeDate(event.target.value)} />
          <button className="btn outline small attendance-arrow" type="button" aria-label="Día siguiente" onClick={() => stepDate(1)} disabled={day === "9999-12-31"}>
            <ChevronRight size={18} aria-hidden="true" />
          </button>
          {day !== today && <button className="btn outline small" type="button" onClick={() => changeDate(today)}>Hoy</button>}
        </div>
      </header>
      {readState(sessions, "Cargando tus clases…", refresh)}
      {sessions.data?.length === 0 && <Notice>No tienes clases asignadas para esta fecha.</Notice>}
      {sessions.data?.length > 0 && (
        <ul className="attendance-sessions">
          {sessions.data.map((session) => {
            const key = `${session.date}/${session.groupId}/${session.fromMin}`;
            return (
              <li key={key} className={open === key ? "attendance-session-selected" : ""}>
                <p className="attendance-session-time">{timeRange(session)}</p>
                <div>
                  <h3>{session.course}</h3>
                  <p>{session.group} · {session.cycle} · {session.room}</p>
                </div>
                <span className="badge">{sessionState(session)}</span>
                <button className={`btn small ${session.canEdit && open !== key ? "blue" : "outline"}`}
                  type="button" aria-expanded={open === key} aria-controls={open === key ? "attendance-roster" : undefined}
                  onClick={() => setOpen(open === key ? null : key)}>
                  {open === key ? "Cerrar lista" : sessionAction(session)}
                </button>
              </li>
            );
          })}
        </ul>
      )}
      {open && <TeacherClass key={open} path={`/docente/asistencia/${open}`} onSaved={refresh} />}
    </section>
  );
}

function TeacherClass({ path, onSaved }) {
  const [revision, setRevision] = useState(0);
  const section = useRef(null);
  const details = useResource(path, revision);
  useEffect(() => section.current?.focus(), []);
  const reload = () => setRevision((value) => value + 1);
  return (
    <section id="attendance-roster" className="attendance-roster" aria-label="Lista de asistencia" ref={section} tabIndex={-1}>
      {readState(details, "Cargando estudiantes…", reload)}
      {details.data && <Roster key={details.data.version} session={details.data} path={path} onSaved={onSaved} reload={reload} />}
    </section>
  );
}

function Roster({ session, path, onSaved, reload }) {
  const [current, setCurrent] = useState(session);
  const [marks, setMarks] = useState(() => session.students.map(({ status, note }) => ({ status, note: note ?? "" })));
  const [feedback, setFeedback] = useState(null);
  const [busy, setBusy] = useState(false);
  const pending = marks.filter(({ status }) => !status).length;
  const missingNote = marks.some(({ status, note }) => status === "JUSTIFICADA" && !note.trim());
  const dirty = marks.some(({ status, note }, index) =>
    status !== current.students[index].status || (status === "JUSTIFICADA" ? note.trim() : "") !== (current.students[index].note ?? ""));
  const canEdit = current.canEdit && current.students.length > 0;

  function update(index, patch) {
    setFeedback(null);
    setMarks((items) => items.map((item, position) => position === index ? { ...item, ...patch } : item));
  }

  async function save(event) {
    event.preventDefault();
    if (busy || !canEdit || pending || missingNote || !dirty) return;
    setBusy(true);
    setFeedback(null);
    try {
      const saved = await api(path, {
        method: "PUT",
        body: {
          version: current.version,
          marks: marks.map((mark, index) => ({ ...mark, enrollmentId: current.students[index].enrollmentId })),
        },
      });
      setCurrent(saved);
      setMarks(saved.students.map(({ status, note }) => ({ status, note: note ?? "" })));
      setFeedback({ text: "Asistencia guardada." });
      onSaved();
    } catch (error) {
      setFeedback({ error: true, text: error.message, reload: error.status === 409 });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={save} aria-busy={busy}>
      <div className="attendance-roster-header">
        <div>
          <h3>{current.course} · {current.group}</h3>
          <p>{date(current.date)} · {timeRange(current)} · {current.room}</p>
        </div>
        {canEdit && (
          <button className="btn outline small" type="button" disabled={busy || !pending} onClick={() => {
            setFeedback(null);
            setMarks((items) => items.map((item) => item.status ? item : { ...item, status: "PRESENTE" }));
          }}>
            <CheckCheck size={16} aria-hidden="true" /> Marcar pendientes como presentes
          </button>
        )}
      </div>
      {current.upcoming && <Notice>Podrás registrar la asistencia cuando empiece la clase.</Notice>}
      {!current.upcoming && !current.canEdit && <Notice>El registro de esta clase está cerrado.</Notice>}
      {!current.students.length && <Notice>Esta clase no tiene estudiantes con matrícula confirmada al inicio.</Notice>}
      {current.students.length > 0 && (
        <ol className="attendance-students">
          {current.students.map((student, index) => {
            const { status, note } = marks[index];
            const name = `${student.name} ${student.surname}`;
            return (
              <li key={student.enrollmentId}>
                <fieldset className="attendance-student" disabled={busy || !canEdit}>
                  <legend>{name}</legend>
                  {canEdit ? (
                    <div className="attendance-mark-options">
                      {statusTypes.map((type) => {
                        const { name: label, icon: Icon } = labels[type];
                        return (
                          <label className={`attendance-mark-option ${statusClass(type)}`} key={type}>
                            <input type="radio" name={student.enrollmentId} value={type}
                              checked={status === type} onChange={() => update(index, { status: type })} />
                            <span><Icon size={16} aria-hidden="true" />{label}</span>
                          </label>
                        );
                      })}
                    </div>
                  ) : status ? <Status status={status} /> : <p>Pendiente</p>}
                  {status === "JUSTIFICADA" && (
                    canEdit ? <Field label="Motivo de la justificación" maxLength={300} value={note} required
                      onChange={(event) => update(index, { note: event.target.value })} /> : <p className="attendance-note">{note}</p>
                  )}
                </fieldset>
              </li>
            );
          })}
        </ol>
      )}
      {feedback && <Notice error={feedback.error}>{feedback.text}</Notice>}
      {feedback?.reload && <button className="btn outline small" type="button" onClick={reload}>Volver a cargar la lista</button>}
      {canEdit && (
        <div className="attendance-submit">
          <p role="status">{pending ? `${pending} de ${marks.length} pendientes` :
            missingNote ? "Completa el motivo de cada justificación." :
            current.version && !dirty ? "Todas las marcas guardadas." : "Lista completa."}</p>
          <button className="btn blue" type="submit" disabled={busy || pending > 0 || missingNote || !dirty}>
            {busy ? "Guardando…" : "Guardar asistencia"}
          </button>
        </div>
      )}
    </form>
  );
}

export function StudentAttendance() {
  const today = limaToday();
  const currentMonth = today.slice(0, 7);
  const [month, setMonth] = useState(currentMonth);
  const [selected, setSelected] = useState(null);
  const [revision, setRevision] = useState(0);
  const attendance = useResource(`/estudiante/asistencia?mes=${month}`, revision, 60000);
  const monthStart = new Date(month + "-01T00:00:00Z");
  const monthEnd = new Date(+monthStart);
  monthEnd.setUTCMonth(monthEnd.getUTCMonth() + 1, 0);
  const offset = (monthStart.getUTCDay() + 6) % 7;
  const records = attendance.data?.records ?? [];
  const grouped = new Map();
  const totals = Object.fromEntries(statusTypes.map((type) => [type, 0]));
  for (const record of records) {
    totals[record.status] += 1;
    if (!grouped.has(record.date)) grouped.set(record.date, []);
    grouped.get(record.date).push(record);
  }
  const activeDate = selected ?? (grouped.has(today) ? today : records.at(-1)?.date ?? (month === currentMonth ? today : month + "-01"));

  function changeMonth(delta) {
    const next = new Date(+monthStart);
    next.setUTCMonth(next.getUTCMonth() + delta);
    setMonth(next.toISOString().slice(0, 7));
    setSelected(null);
  }

  return (
    <section className="card attendance" aria-labelledby="student-attendance-title">
      <header className="attendance-header">
        <div>
          <h2 id="student-attendance-title"><CalendarDays aria-hidden="true" /> Mi asistencia</h2>
          <p>Consulta las marcas que tus docentes registraron en cada clase.</p>
        </div>
        <div className="attendance-month-controls">
          <button className="btn outline small attendance-arrow" type="button" aria-label="Mes anterior"
            onClick={() => changeMonth(-1)} disabled={month === "1900-01"}>
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <strong aria-live="polite">{monthFormat.format(monthStart)}</strong>
          <button className="btn outline small attendance-arrow" type="button" aria-label="Mes siguiente"
            onClick={() => changeMonth(1)} disabled={month >= currentMonth}>
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      </header>
      {readState(attendance, "Cargando tu asistencia…", () => setRevision((value) => value + 1))}
      {attendance.data && (
        <>
          <dl className="attendance-summary">
            {statusTypes.map((type) => {
              const { plural, icon: Icon } = labels[type];
              return (
                <div className={`attendance-total ${statusClass(type)}`} key={type}>
                  <dt><Icon size={17} aria-hidden="true" />{plural}</dt>
                  <dd>{totals[type]}</dd>
                </div>
              );
            })}
          </dl>
          {!records.length && <Notice>Aún no hay marcas registradas en este mes.</Notice>}
          <div className="attendance-month-layout">
            <table className="attendance-calendar" aria-label={`Calendario de ${monthFormat.format(monthStart)}`}>
              <thead><tr>{weekdays.map((day) => <th scope="col" key={day}>{day}</th>)}</tr></thead>
              <tbody>
                {Array.from({ length: Math.ceil((offset + monthEnd.getUTCDate()) / 7) }, (_, week) => (
                  <tr key={week}>
                    {weekdays.map((day, column) => {
                      const number = week * 7 + column + 1 - offset;
                      if (number < 1 || number > monthEnd.getUTCDate()) return <td key={day} />;
                      const key = month + "-" + String(number).padStart(2, "0");
                      const entries = grouped.get(key) ?? [];
                      const marks = [...new Set(entries.map(({ status }) => status))];
                      const summary = marks.length
                        ? marks.map((type) => `${labels[type].plural} ${entries.filter(({ status }) => status === type).length}`).join(", ")
                        : "Sin registro";
                      return (
                        <td key={day}>
                          <button type="button" className="attendance-calendar-day" aria-pressed={activeDate === key}
                            aria-current={key === today ? "date" : undefined}
                            aria-label={`${date(key)}, ${summary}`} onClick={() => setSelected(key)}>
                            <span>{number}</span>
                            {marks.length > 0 && (
                              <span className="attendance-calendar-marks" aria-hidden="true">
                                {marks.map((type) => {
                                  const Icon = labels[type].icon;
                                  return <Icon key={type} size={13} className={statusClass(type)} />;
                                })}
                              </span>
                            )}
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
            <aside className="attendance-day" aria-labelledby="attendance-day-title">
              <h3 id="attendance-day-title">{date(activeDate)}</h3>
              {(grouped.get(activeDate) ?? []).length ? (
                <ul>
                  {grouped.get(activeDate).map((entry) => (
                    <li key={entry.sessionId}>
                      <Status status={entry.status} />
                      <strong>{entry.course}</strong>
                      <p>{entry.group} · {timeRange(entry)}</p>
                      {entry.note && <p className="attendance-note">{entry.note}</p>}
                    </li>
                  ))}
                </ul>
              ) : <p>No hay marcas registradas para este día.</p>}
            </aside>
          </div>
        </>
      )}
    </section>
  );
}
