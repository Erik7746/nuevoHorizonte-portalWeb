import { useEffect, useRef, useState } from "react";
import { api, clock, date, groupTime, money, useResource } from "./api.js";
import { Field, Loading, Notice } from "./layout.jsx";

const path = "/gestion/academico";
const sections = {
  cycles: { label: "Ciclos", item: "ciclo", create: "Nuevo ciclo", path: "ciclos" },
  courses: { label: "Cursos", item: "curso", create: "Nuevo curso", path: "cursos" },
  rooms: { label: "Aulas", item: "aula", create: "Nueva aula", path: "aulas" },
  groups: { label: "Grupos y horarios", item: "grupo", create: "Nuevo grupo", path: "grupos" },
};
const weekdays = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
const weekOrder = [1, 2, 3, 4, 5, 6, 0];

function civilDate(value) {
  return value?.slice(0, 10) ?? "";
}

function limaInput(value) {
  if (!value) return "";
  return new Date(Date.parse(value) - 5 * 60 * 60 * 1000).toISOString().slice(0, 16);
}

function lines(value) {
  return [...new Set(value.split("\n").map((line) => line.trim()).filter(Boolean))];
}

function minutes(value) {
  const [hours, mins] = value.split(":").map(Number);
  return hours * 60 + mins;
}

function endingMinute(value) {
  return value === "00:00" ? 1440 : minutes(value);
}

function recordId(record) {
  return record?.slug ?? record?.id;
}

export function AcademicCoordinator() {
  const [revision, refresh] = useState(0);
  const [campusId, setCampusId] = useState("");
  const [section, setSection] = useState("cycles");
  const [editing, setEditing] = useState(null);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const editorTitle = useRef(null);
  const { data, error } = useResource(path, revision);
  useEffect(() => {
    if (editing) editorTitle.current?.focus();
  }, [editing]);

  if (!data) {
    return (
      <section className="card">
        <Loading error={error} />
        {error && (
          <button className="btn outline" onClick={() => refresh((i) => i + 1)}>
            Volver a cargar
          </button>
        )}
      </section>
    );
  }
  const campus = data.campuses.find((site) => site.id === campusId) ?? data.campuses[0];
  if (!campus) return <Notice>No tienes sedes asignadas para gestionar.</Notice>;

  const cycles = data.cycles.filter((cycle) =>
    cycle.campusIds
      ? cycle.campusIds.includes(campus.id)
      : cycle.campusId === campus.id ||
        data.groups.some((group) => group.campusId === campus.id && group.cycleId === cycle.slug),
  );
  const courses = data.courses.filter((course) => course.campusId === campus.id);
  const rooms = data.rooms.filter((room) => room.campusId === campus.id);
  const groups = data.groups.filter((group) => group.campusId === campus.id);
  const visible = { cycles, courses, rooms, groups, teachers: data.teachers };
  const info = sections[section];
  const rows = visible[section];

  function openEditor(entry) {
    setEditing({ entry });
    setFeedback(null);
  }

  function closeEditor() {
    setEditing(null);
    setFeedback(null);
  }

  async function save(body) {
    if (busy) return;
    const itemId = recordId(editing.entry);
    const suffix = itemId === undefined ? "" : "/" + encodeURIComponent(itemId);
    setBusy(true);
    setFeedback(null);
    try {
      await api(path + "/" + info.path + suffix, {
        method: itemId === undefined ? "POST" : "PATCH",
        body: { ...body, campusId: campus.id },
      });
      setEditing(null);
      setFeedback({ text: "Se guardaron los cambios." });
      refresh((i) => i + 1);
    } catch (err) {
      setFeedback({ error: true, text: err.message });
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="card academic-panel">
      <div className="academic-heading">
        <h2>Gestión académica</h2>
        <Field label="Sede">
          <select value={campus.id} disabled={busy} onChange={(event) => {
            setCampusId(event.target.value);
            closeEditor();
          }}>
            {data.campuses.map((site) => <option key={site.id} value={site.id}>{site.name}</option>)}
          </select>
        </Field>
      </div>
      <nav aria-label="Gestión académica" className="academic-sections">
        {Object.entries(sections).map(([id, item]) => (
          <button
            key={id}
            type="button"
            className={"btn small " + (id === section ? "blue" : "outline")}
            aria-pressed={id === section}
            disabled={busy}
            onClick={() => {
              if (id === section) return;
              setSection(id);
              closeEditor();
            }}
          >
            {item.label}
          </button>
        ))}
      </nav>

      {editing ? (
        <div className="academic-editor" aria-busy={busy}>
          <h3 ref={editorTitle} tabIndex={-1}>{editing.entry ? "Editar " + info.item : info.create}</h3>
          <div inert={busy}>
            {section === "cycles" && (
              <CycleEditor record={editing.entry} courses={courses} onSave={save} />
            )}
            {(section === "courses" || section === "rooms") && (
              <ResourceEditor record={editing.entry} room={section === "rooms"} onSave={save} />
            )}
            {section === "groups" && (
              <GroupEditor record={editing.entry} visible={visible} onSave={save} />
            )}
          </div>
          {feedback && <Notice error={feedback.error}>{feedback.text}</Notice>}
          <div className="hero-actions">
            <button className="btn blue" type="submit" form="academic-editor" disabled={busy}>
              {busy ? "Guardando…" : "Guardar cambios"}
            </button>
            <button className="btn outline" type="button" onClick={closeEditor} disabled={busy}>
              Cancelar
            </button>
          </div>
        </div>
      ) : (
        <>
          {feedback && <Notice error={feedback.error}>{feedback.text}</Notice>}
          <div className="academic-list-heading">
            <h3>{info.label}</h3>
            <button className="btn blue" type="button" onClick={() => openEditor(null)}>
              {info.create}
            </button>
          </div>
          {!rows.length && <Notice>Aún no hay {info.label.toLowerCase()} en esta sede.</Notice>}
          <div className="academic-list">
            {rows.map((row) => (
              <article className="enrollment" key={recordId(row)}>
                <div className="academic-row-heading">
                  <strong>{row.name}</strong>
                  {row.editable === false ? (
                    <span className="badge">Solo lectura</span>
                  ) : (
                    <button className="btn outline small" type="button" onClick={() => openEditor(row)}
                      aria-label={"Editar " + row.name}>
                      Editar
                    </button>
                  )}
                </div>
                <RecordDetails row={row} section={section} visible={visible} />
              </article>
            ))}
          </div>
        </>
      )}
    </section>
  );
}

function RecordDetails({ row, section, visible }) {
  if (section === "cycles") {
    return (
      <>
        <p>{row.period} · {date(row.start)} – {date(row.end)} · {row.published ? "Publicado" : "Borrador"}</p>
        <p>{money(row.fee)} de matrícula · {money(row.tuition)} por {row.priceUnit}</p>
        <small>{row.courses.join(" · ") || "Sin cursos asignados"}</small>
      </>
    );
  }
  if (section === "courses" || section === "rooms") {
    return (
      <p>
        {section === "rooms" && row.capacity + " plazas · "}
        {section === "rooms" ? (row.active ? "Activa" : "Inactiva") : (row.active ? "Activo" : "Inactivo")}
      </p>
    );
  }
  const cycle = visible.cycles.find((item) => item.slug === row.cycleId);
  const legacyTeacher = visible.teachers.find(({ id }) => id === row.teacherId);
  return (
    <>
      <p>
        {cycle?.name ?? row.cycleId} · {row.shift} · {Math.min(row.capacity, row.roomCapacity)} plazas
        {row.available !== undefined && ` · ${row.available} libres`}
      </p>
      {row.schedules.length ? (
        <ul className="academic-schedule-list">
          {row.schedules.map((block) => {
            const course = visible.courses.find(({ id }) => id === block.courseId);
            const room = visible.rooms.find(({ id }) => id === block.roomId);
            const teacher = visible.teachers.find(({ id }) => id === block.teacherId);
            return (
              <li key={block.id}>
                <b>{course?.name ?? block.course?.name ?? "Curso"}</b>
                <span>{groupTime(block)} · {room?.name ?? block.room?.name ?? "Aula"}</span>
                <span>{teacher ? teacher.name + " " + teacher.surname : block.teacherId ? "Docente asignado" : "Sin docente"}</span>
              </li>
            );
          })}
        </ul>
      ) : (
        <p>
          Horario general · {groupTime(row)} · {row.room}
          {legacyTeacher && " · " + legacyTeacher.name + " " + legacyTeacher.surname}
        </p>
      )}
    </>
  );
}

function CycleEditor({ record, courses, onSave }) {
  const linked = record?.courseIds ?? [];
  const options = courses.filter((course) => course.active || linked.includes(course.id));
  return (
    <form id="academic-editor" onSubmit={(event) => {
      event.preventDefault();
      const values = new FormData(event.currentTarget);
      onSave({
        slug: values.get("slug"),
        name: values.get("name"),
        period: values.get("period"),
        summary: values.get("summary"),
        weeks: Number(values.get("weeks")),
        start: values.get("start"),
        end: values.get("end"),
        opens: values.get("opens") + ":00-05:00",
        closes: values.get("closes") + ":00-05:00",
        tuition: values.get("tuition"),
        priceUnit: values.get("priceUnit"),
        fee: values.get("fee"),
        areas: lines(values.get("areas")),
        courseIds: values.getAll("courseIds").map(Number),
        universities: lines(values.get("universities")),
        published: values.has("published"),
      });
    }}>
      <div className="pair">
        <Field label="Nombre del ciclo" name="name" defaultValue={record?.name} required />
        <Field label="Código URL (por ejemplo, anual-2027)" name="slug" defaultValue={record?.slug}
          readOnly={!!record} pattern="[a-z0-9]+(-[a-z0-9]+)*" required />
      </div>
      <div className="pair">
        <Field label="Periodo académico" name="period" defaultValue={record?.period} required />
        <Field label="Duración en semanas" name="weeks" type="number" min={1} step={1} defaultValue={record?.weeks} required />
      </div>
      <Field label="Descripción">
        <textarea name="summary" rows={3} maxLength={191} defaultValue={record?.summary} required />
      </Field>
      <div className="pair">
        <Field label="Inicio de clases" name="start" type="date" defaultValue={civilDate(record?.start)} required />
        <Field label="Fin de clases" name="end" type="date" defaultValue={civilDate(record?.end)} required />
      </div>
      <div className="pair">
        <Field label="Apertura de matrícula (Lima)" name="opens" type="datetime-local" defaultValue={limaInput(record?.opens)} required />
        <Field label="Cierre de matrícula (Lima)" name="closes" type="datetime-local" defaultValue={limaInput(record?.closes)} required />
      </div>
      <div className="academic-form-row">
        <Field label="Derecho de matrícula (S/)" name="fee" type="number" min={0} step="0.01" defaultValue={record?.fee} required />
        <Field label="Pensión (S/)" name="tuition" type="number" min={0} step="0.01" defaultValue={record?.tuition} required />
        <Field label="Unidad de pensión">
          <select name="priceUnit" defaultValue={record?.priceUnit ?? "mes"} required>
            <option value="mes">Mes</option>
            <option value="ciclo completo">Ciclo completo</option>
            {record?.priceUnit && !["mes", "ciclo completo"].includes(record.priceUnit) && (
              <option value={record.priceUnit}>{record.priceUnit}</option>
            )}
          </select>
        </Field>
      </div>
      <div className="pair">
        <Field label="Áreas (una por línea)">
          <textarea name="areas" rows={3} defaultValue={record?.areas.join("\n")} required />
        </Field>
        <Field label="Universidades de referencia (una por línea)">
          <textarea name="universities" rows={3} defaultValue={record?.universities.join("\n")} />
        </Field>
      </div>
      <fieldset className="academic-fieldset">
        <legend>Cursos del ciclo</legend>
        {options.length ? (
          <div className="academic-options">
            {options.map((course) => (
              <label className="check" key={course.id}>
                <input type="checkbox" name="courseIds" value={course.id} defaultChecked={linked.includes(course.id)} />
                {course.name}{!course.active && " (inactivo)"}
              </label>
            ))}
          </div>
        ) : <p>Crea los cursos de esta sede para poder asignarlos.</p>}
      </fieldset>
      <label className="check">
        <input type="checkbox" name="published" defaultChecked={record?.published ?? false} />
        Publicar la oferta del ciclo
      </label>
      {!record?.published && <p>Para publicar, asigna cursos y configura al menos un grupo con horario.</p>}
    </form>
  );
}

function ResourceEditor({ record, room, onSave }) {
  return (
    <form id="academic-editor" onSubmit={(event) => {
      event.preventDefault();
      const values = new FormData(event.currentTarget);
      const body = { name: values.get("name"), active: values.has("active") };
      if (room) body.capacity = Number(values.get("capacity"));
      onSave(body);
    }}>
      <Field label={room ? "Nombre del aula" : "Nombre del curso"} name="name" defaultValue={record?.name} required />
      {room && (
        <Field label="Aforo" name="capacity" type="number" min={1} step={1} defaultValue={record?.capacity} required />
      )}
      <label className="check">
        <input type="checkbox" name="active" defaultChecked={record?.active ?? true} />
        {room ? "Aula activa" : "Curso activo"}
      </label>
    </form>
  );
}

const emptySchedule = {
  courseId: "",
  roomId: "",
  teacherId: "",
  days: [],
  start: "",
  end: "",
};

function GroupEditor({ record, visible, onSave }) {
  const { cycles, courses, rooms, teachers } = visible;
  const [cycleId, setCycleId] = useState(record?.cycleId ?? cycles[0]?.slug ?? "");
  const [validation, setValidation] = useState("");
  const sequence = useRef(0);
  const [blocks, setBlocks] = useState(() => {
    if (record?.schedules.length) {
      return record.schedules.map((block) => ({
        ...block,
        key: "saved-" + block.id,
        start: clock(block.fromMin),
        end: clock(block.untilMin % 1440),
      }));
    }
    const oldRoom = rooms.find((room) => room.name === record?.room && room.active);
    return [{
      ...emptySchedule,
      key: "initial",
      roomId: oldRoom?.id ?? "",
      teacherId: teachers.some((teacher) => teacher.id === record?.teacherId) ? record.teacherId : "",
      days: record?.days ?? [],
      start: record ? clock(record.fromMin) : "",
      end: record ? clock(record.untilMin % 1440) : "",
    }];
  });
  const cycle = cycles.find((item) => item.slug === cycleId);
  const usableCourses = courses.filter((course) => cycle?.courseIds.includes(course.id));
  const activeRooms = rooms.filter((room) => room.active);

  function edit(key, update) {
    setValidation("");
    setBlocks((items) => items.map((item) => item.key === key ? { ...item, ...update } : item));
  }

  function save(event) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const invalid = blocks.findIndex((block) => !block.days.length || minutes(block.start) >= endingMinute(block.end));
    if (invalid >= 0) {
      setValidation("Revisa los días y las horas del bloque " + (invalid + 1) + ".");
      return;
    }
    setValidation("");
    onSave({
      cycleId,
      name: values.get("name"),
      shift: values.get("shift"),
      capacity: Number(values.get("capacity")),
      schedules: blocks.map((block) => ({
        courseId: Number(block.courseId),
        roomId: Number(block.roomId),
        teacherId: block.teacherId || null,
        days: block.days,
        fromMin: minutes(block.start),
        untilMin: endingMinute(block.end),
      })),
    });
  }

  return (
    <form id="academic-editor" onSubmit={save}>
      <Field label="Ciclo">
        <select value={cycleId} disabled={!!record} required onChange={(event) => {
          setCycleId(event.target.value);
          setBlocks((items) => items.map((item) => ({ ...item, courseId: "" })));
          setValidation("");
        }}>
          <option value="">Selecciona un ciclo</option>
          {cycles.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}
        </select>
      </Field>
      <div className="academic-form-row">
        <Field label="Nombre del grupo" name="name" defaultValue={record?.name} required />
        <Field label="Turno" name="shift" defaultValue={record?.shift} placeholder="Mañana, tarde o noche" required />
        <Field label="Cupo" name="capacity" type="number" min={1} step={1} defaultValue={record?.capacity} required />
      </div>
      {record && !record.schedules.length && (
        <Notice>
          El horario general registrado es {groupTime(record)} en {record.room}. Asigna los cursos para guardar el horario por bloques.
        </Notice>
      )}
      {cycle && !usableCourses.some((course) => course.active) && (
        <Notice>Asigna cursos activos a este ciclo para programar el horario.</Notice>
      )}
      {!activeRooms.length && <Notice>Registra un aula activa para programar el horario.</Notice>}
      <h4>Horarios semanales</h4>
      {blocks.map((block, index) => (
        <ScheduleEditor
          key={block.key}
          index={index + 1}
          block={block}
          courses={usableCourses.filter((course) => course.active || course.id === Number(block.courseId))}
          rooms={rooms.filter((room) => room.active || room.id === Number(block.roomId))}
          teachers={teachers}
          onChange={(update) => edit(block.key, update)}
          onRemove={blocks.length > 1 ? () => {
            setBlocks((items) => items.filter((item) => item.key !== block.key));
            setValidation("");
          } : null}
        />
      ))}
      <button className="btn outline small" type="button" onClick={() => {
        const key = "new-" + sequence.current++;
        setBlocks((items) => [...items, { ...emptySchedule, key }]);
      }}>
        Agregar bloque
      </button>
      {validation && <Notice error>{validation}</Notice>}
    </form>
  );
}

function ScheduleEditor({ index, block, courses, rooms, teachers, onChange, onRemove }) {
  return (
    <fieldset className="academic-fieldset academic-block">
      <legend>Bloque {index}</legend>
      <div className="academic-form-row">
        <Field label="Curso">
          <select value={block.courseId} onChange={(event) => onChange({ courseId: event.target.value })} required>
            <option value="">Selecciona un curso</option>
            {courses.map((course) => <option key={course.id} value={course.id}>{course.name}</option>)}
          </select>
        </Field>
        <Field label="Aula">
          <select value={block.roomId} onChange={(event) => onChange({ roomId: event.target.value })} required>
            <option value="">Selecciona un aula</option>
            {rooms.map((room) => <option key={room.id} value={room.id}>{room.name} · {room.capacity} plazas</option>)}
          </select>
        </Field>
        <Field label="Docente">
          <select value={block.teacherId ?? ""} onChange={(event) => onChange({ teacherId: event.target.value })}>
            <option value="">Sin asignar</option>
            {teachers.map((teacher) => <option key={teacher.id} value={teacher.id}>{teacher.name} {teacher.surname}</option>)}
          </select>
        </Field>
      </div>
      <div className="pair">
        <Field label="Hora de inicio (Lima)" type="time" value={block.start} onChange={(event) => onChange({ start: event.target.value })} required />
        <Field label="Hora de fin (Lima, 00:00 para medianoche)" type="time" value={block.end} onChange={(event) => onChange({ end: event.target.value })} required />
      </div>
      <fieldset className="academic-weekdays">
        <legend>Días de clase</legend>
        <div className="academic-options">
          {weekOrder.map((day) => (
            <label key={day} className="check">
              <input type="checkbox" checked={block.days.includes(day)} onChange={(event) => {
                const selected = event.target.checked
                  ? [...block.days, day]
                  : block.days.filter((value) => day !== value);
                onChange({ days: weekOrder.filter((value) => selected.includes(value)) });
              }} />
              {weekdays[day]}
            </label>
          ))}
        </div>
      </fieldset>
      {onRemove && (
        <button className="textlink" type="button" onClick={onRemove}>Quitar bloque {index}</button>
      )}
    </fieldset>
  );
}
