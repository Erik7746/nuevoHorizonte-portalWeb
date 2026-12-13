import { useEffect, useRef, useState } from "react";
import { api, clock, date, groupTime, money, useResource } from "./api.js";
import { Field, Loading, Notice } from "./layout.jsx";
import { WeeklySchedule } from "./weekly-schedule.jsx";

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

function fullName(teacher) {
  return `${teacher.name} ${teacher.surname}`;
}

function scheduleLabels(blocks, { courses, rooms, teachers }) {
  return blocks.map((block) => {
    const teacher = teachers.find(({ id }) => id === block.teacherId) ?? block.teacher;
    return {
      ...block,
      courseName: courses.find(({ id }) => id === Number(block.courseId))?.name,
      roomName: rooms.find(({ id }) => id === Number(block.roomId))?.name,
      teacherName: teacher ? fullName(teacher) : block.teacherId ? "Docente asignado" : "Sin docente",
    };
  });
}

export function AcademicCoordinator() {
  const [revision, refresh] = useState(0);
  const [campusId, setCampusId] = useState("");
  const [section, setSection] = useState("cycles");
  const [editing, setEditing] = useState(null);
  const [detailId, setDetailId] = useState(null);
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
  const detail = groups.find(({ id }) => id === detailId);

  function openEditor(entry) {
    setDetailId(null);
    setEditing({ entry });
    setFeedback(null);
  }

  function closeEditor() {
    setEditing(null);
    setDetailId(null);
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
        {data.campuses.length === 1 ? <p>{campus.name}</p> : (
          <Field label="Sede">
            <select value={campus.id} disabled={busy} onChange={(event) => {
              setCampusId(event.target.value);
              closeEditor();
            }}>
              {data.campuses.map((site) => <option key={site.id} value={site.id}>{site.name}</option>)}
            </select>
          </Field>
        )}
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
              <ResourceEditor record={editing.entry} room={section === "rooms"} teachers={visible.teachers} onSave={save} />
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
          <div className={"academic-list" + (section === "groups" ? " academic-groups" : "")}>
            {rows.map((row) => (
              <article
                className="enrollment"
                key={recordId(row)}
                onDoubleClick={section === "groups" ? (event) => {
                  if (!event.target.closest("button")) setDetailId(row.id);
                } : undefined}
              >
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
                {section === "groups" && (
                  <button className="textlink academic-view-group" type="button" aria-haspopup="dialog"
                    aria-label={`Ver detalles de ${row.name}, ${visible.cycles.find(({ slug }) => slug === row.cycleId)?.name ?? row.shift}`}
                    onClick={() => setDetailId(row.id)}>
                    Ver detalles
                  </button>
                )}
              </article>
            ))}
          </div>
        </>
      )}
      {detail && (
        <GroupDetails group={detail} campus={campus} visible={visible}
          onClose={() => setDetailId(null)} onEdit={() => openEditor(detail)} />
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
    const assigned = visible.teachers.filter(({ id }) => row.teacherIds?.includes(id));
    const unavailable = (row.teacherIds?.length ?? 0) - assigned.length;
    return (
      <>
        <p>
          {section === "rooms" && row.capacity + " plazas · "}
          {section === "rooms" ? (row.active ? "Activa" : "Inactiva") : (row.active ? "Activo" : "Inactivo")}
        </p>
        {section === "courses" && (
          <p>{[
            ...assigned.map(fullName),
            ...(unavailable ? [`${unavailable} ${unavailable === 1 ? "docente no disponible" : "docentes no disponibles"}`] : []),
          ].join(" · ") || "Sin docentes asignados"}</p>
        )}
      </>
    );
  }
  const cycle = visible.cycles.find((item) => item.slug === row.cycleId);
  const legacyTeacher = visible.teachers.find(({ id }) => id === row.teacherId) ?? row.teacher;
  return (
    <>
      <p>
        {cycle?.name ?? row.cycleId} · {row.shift} · {Math.min(row.capacity, row.roomCapacity)} plazas
        {row.available !== undefined && ` · ${row.available} libres`}
      </p>
      {row.schedules.length ? (
        <p>{row.schedules.reduce((total, block) => total + block.days.length, 0)} clases por semana</p>
      ) : (
        <p>
          Horario general · {groupTime(row)} · {row.room}
          {legacyTeacher && " · " + fullName(legacyTeacher)}
        </p>
      )}
    </>
  );
}

function GroupDetails({ group, campus, visible, onClose, onEdit }) {
  const dialog = useRef(null);
  useEffect(() => {
    dialog.current?.showModal();
  }, []);
  const cycle = visible.cycles.find(({ slug }) => slug === group.cycleId);
  const blocks = scheduleLabels(group.schedules, visible);
  const capacity = Math.min(group.capacity, group.roomCapacity);
  const rooms = [...new Set(blocks.map(({ roomName }) => roomName).filter(Boolean))];
  const legacyTeacher = visible.teachers.find(({ id }) => id === group.teacherId) ?? group.teacher;
  const teachers = blocks.length
    ? [...new Set(blocks.filter(({ teacherId }) => teacherId).map(({ teacherName }) => teacherName))]
    : legacyTeacher ? [fullName(legacyTeacher)] : [];
  return (
    <dialog className="academic-group-dialog" ref={dialog} onClose={onClose} aria-labelledby="academic-group-title">
      <div className="academic-group-dialog-header">
        <div>
          <h3 id="academic-group-title">{group.name} · {group.shift}</h3>
          <p>{cycle?.name ?? group.cycleId} · {campus.name}</p>
        </div>
        <button className="btn outline small" type="button" onClick={() => dialog.current.close()}>Cerrar</button>
      </div>
      <dl className="academic-group-facts">
        {cycle && <div><dt>Periodo</dt><dd>{cycle.period}</dd></div>}
        {cycle && <div><dt>Fechas de clase</dt><dd>{date(cycle.start)} – {date(cycle.end)}</dd></div>}
        <div><dt>Capacidad</dt><dd>{capacity} plazas</dd></div>
        <div><dt>Vacantes</dt><dd>{group.available} libres · {capacity - group.available} ocupadas</dd></div>
        {group.confirmed !== undefined && <div><dt>Confirmadas</dt><dd>{group.confirmed}</dd></div>}
        {group.reserved !== undefined && <div><dt>Reservas vigentes</dt><dd>{group.reserved}</dd></div>}
        <div><dt>Aulas</dt><dd>{rooms.join(" · ") || group.room}</dd></div>
        <div><dt>Docentes</dt><dd>{teachers.join(" · ") || "Sin asignar"}</dd></div>
      </dl>
      {blocks.length ? (
        <WeeklySchedule title="Horario semanal" blocks={blocks} />
      ) : (
        <div className="academic-fieldset">
          <h4>Horario general</h4>
          <p>{groupTime(group)} · {group.room}</p>
          <p>Este grupo aún no tiene clases programadas por curso.</p>
        </div>
      )}
      <div className="hero-actions">
        <button className="btn blue" type="button" onClick={onEdit}>Editar grupo</button>
      </div>
    </dialog>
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

function ResourceEditor({ record, room, teachers, onSave }) {
  const teacherIds = record?.teacherIds ?? [];
  const unavailable = teacherIds.filter((id) => !teachers.some((teacher) => teacher.id === id));
  return (
    <form id="academic-editor" onSubmit={(event) => {
      event.preventDefault();
      const values = new FormData(event.currentTarget);
      const body = { name: values.get("name"), active: values.has("active") };
      if (room) body.capacity = Number(values.get("capacity"));
      else body.teacherIds = values.getAll("teacherIds");
      onSave(body);
    }}>
      <Field label={room ? "Nombre del aula" : "Nombre del curso"} name="name" defaultValue={record?.name} required />
      {room && (
        <Field label="Aforo" name="capacity" type="number" min={1} step={1} defaultValue={record?.capacity} required />
      )}
      {!room && (
        <fieldset className="academic-fieldset">
          <legend>Docentes que pueden dictar este curso</legend>
          {!teachers.length && <p>Aún no hay docentes activos con correo verificado.</p>}
          <div className="academic-teacher-options">
            {teachers.map((teacher) => (
              <label className="check" key={teacher.id}>
                <input type="checkbox" name="teacherIds" value={teacher.id} defaultChecked={teacherIds.includes(teacher.id)} />
                {fullName(teacher)}
              </label>
            ))}
            {unavailable.map((id, index) => (
              <label className="check" key={id}>
                <input type="checkbox" name="teacherIds" value={id} defaultChecked />
                Docente no disponible{unavailable.length > 1 ? ` (${index + 1})` : ""}
              </label>
            ))}
          </div>
        </fieldset>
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

function scheduleRange(record, shift) {
  if (record && !record.schedules.length) return record;
  switch (shift.trim().toLowerCase()) {
    case "tarde": return { fromMin: 840, untilMin: 1140 };
    case "noche": return { fromMin: 1110, untilMin: 1320 };
    default: return undefined;
  }
}

function occupiedRooms(slot, cycle, { groups, cycles, rooms }, editingId) {
  const occupied = new Set();
  const from = minutes(slot.start);
  const until = endingMinute(slot.end);
  if (!cycle || !(from < until) || !slot.days.length) return occupied;

  const dayMs = 86400000;
  for (const group of groups) {
    if (group.id === editingId) continue;
    const other = cycles.find(({ slug }) => slug === group.cycleId);
    if (!other) continue;
    const first = Math.max(Date.parse(cycle.start), Date.parse(other.start));
    const last = Math.min(Date.parse(cycle.end), Date.parse(other.end));
    const weekdays = new Set();
    for (let day = first; day <= Math.min(last, first + 6 * dayMs); day += dayMs)
      weekdays.add(new Date(day).getUTCDay());
    for (const block of group.schedules.length ? group.schedules : [group]) {
      if (from >= block.untilMin || block.fromMin >= until) continue;
      if (!block.days.some((day) => weekdays.has(day) && slot.days.includes(day))) continue;
      const roomId = block.roomId ?? rooms.find(({ name }) =>
        name.toLocaleLowerCase("es-PE") === group.room.toLocaleLowerCase("es-PE"))?.id;
      occupied.add(roomId);
    }
  }
  return occupied;
}

function GroupEditor({ record, visible, onSave }) {
  const { cycles, courses, rooms, teachers } = visible;
  const [cycleId, setCycleId] = useState(record?.cycleId ?? cycles[0]?.slug ?? "");
  const [shift, setShift] = useState(record?.shift ?? "");
  const [capacity, setCapacity] = useState(record?.capacity ?? "");
  const [validation, setValidation] = useState("");
  const [selectedKey, setSelectedKey] = useState(null);
  const sequence = useRef(0);
  const blockEditor = useRef(null);
  const [blocks, setBlocks] = useState(() => (record?.schedules ?? []).map((block) => ({
    ...block,
    key: "saved-" + block.id,
    start: clock(block.fromMin),
    end: clock(block.untilMin % 1440),
  })));
  const cycle = cycles.find((item) => item.slug === cycleId);
  const usableCourses = courses.filter((course) => course.active && cycle?.courseIds.includes(course.id));
  const activeRooms = rooms.filter((room) => room.active);
  const selected = blocks.find(({ key }) => key === selectedKey);
  const incomplete = blocks.filter((block) => (
    !block.courseId || !block.days.length || !(minutes(block.start) < endingMinute(block.end))
  ));
  const selectedCourse = usableCourses.find(({ id }) => id === Number(selected?.courseId));
  const eligibleTeachers = teachers.filter(({ id }) => selectedCourse?.teacherIds?.includes(id));
  const selectedOccupied = selected ? occupiedRooms(selected, cycle, visible, record?.id) : new Set();

  function chooseRoom(slot) {
    const occupied = occupiedRooms(slot, cycle, visible, record?.id);
    const available = activeRooms.filter((room) => room.capacity >= Number(capacity) && !occupied.has(room.id));
    return available.find(({ id }) => id === Number(selected?.roomId))
      ?? available.find(({ name }) => name === record?.room)
      ?? available[0];
  }

  function edit(key, update) {
    setValidation("");
    setBlocks((items) => items.map((item) => item.key === key ? { ...item, ...update } : item));
  }

  function selectBlock(key, focus = false) {
    setSelectedKey(key);
    if (focus) window.requestAnimationFrame(() => blockEditor.current?.focus());
  }

  function addBlock(values, focus = false) {
    const key = "new-" + sequence.current++;
    const block = { ...emptySchedule, ...values, key };
    if (!Object.hasOwn(values, "roomId")) {
      block.roomId = chooseRoom(block)?.id ?? "";
      if (block.days.length && !block.roomId)
        setValidation("No hay un aula libre con el aforo necesario en ese horario. Cambia la hora o el día.");
    }
    setBlocks((items) => [...items, block]);
    selectBlock(key, focus);
  }

  function place(source, target) {
    const { day, start } = target;
    const current = source.type === "block" ? blocks.find(({ key }) => key === source.blockKey) : null;
    if (source.type === "block" && !current) return false;
    if (current && source.day === day && current.start === start) return true;

    const from = minutes(start);
    const until = current ? from + endingMinute(current.end) - minutes(current.start) : endingMinute(target.end);
    if (!(from < until && until <= 1440)) {
      setValidation("El bloque no cabe en el horario elegido.");
      return false;
    }
    const overlaps = blocks.some((block) => (
      !(block === current && source.day === day) && block.days.includes(day) &&
      from < endingMinute(block.end) && minutes(block.start) < until
    ));
    if (overlaps) {
      setValidation("Ese horario se superpone con otra clase del grupo. Elige un espacio libre.");
      return false;
    }

    setValidation("");
    const times = { days: [day], start, end: clock(until % 1440) };
    if (!current) {
      addBlock({ ...times, courseId: source.courseId });
    } else if (current.days.length === 1) {
      edit(current.key, times);
      selectBlock(current.key);
    } else {
      edit(current.key, { days: current.days.filter((value) => value !== source.day) });
      addBlock({ ...times, courseId: current.courseId, roomId: current.roomId, teacherId: current.teacherId });
    }
    return true;
  }

  function save(event) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    if (!blocks.length) {
      setValidation("Agrega al menos un bloque al horario del grupo.");
      return;
    }
    const invalid = blocks.find((block) => (
      !usableCourses.some(({ id }) => id === Number(block.courseId)) ||
      !activeRooms.some(({ id }) => id === Number(block.roomId)) ||
      !block.days.length || !(minutes(block.start) < endingMinute(block.end))
    ));
    if (invalid) {
      selectBlock(invalid.key, true);
      setValidation("Completa el curso, el aula, los días y las horas del bloque seleccionado.");
      return;
    }
    setValidation("");
    onSave({
      cycleId,
      name: values.get("name"),
      shift,
      capacity: Number(capacity),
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
          setBlocks((items) => items.map((item) => ({ ...item, courseId: "", teacherId: "" })));
          setValidation("");
        }}>
          <option value="">Selecciona un ciclo</option>
          {cycles.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}
        </select>
      </Field>
      <div className="academic-form-row">
        <Field label="Nombre del grupo" name="name" defaultValue={record?.name} required />
        <Field label="Turno" name="shift" value={shift} onChange={(event) => setShift(event.target.value)} placeholder="Mañana, tarde o noche" required />
        <Field label="Cupo" name="capacity" type="number" min={1} step={1} value={capacity}
          onChange={(event) => setCapacity(event.target.value)} required />
      </div>
      {record && !record.schedules.length && (
        <Notice>
          El horario general registrado es {groupTime(record)} en {record.room}. Asigna los cursos para guardar el horario por bloques.
        </Notice>
      )}
      {cycle && !usableCourses.length && (
        <Notice>Asigna cursos activos a este ciclo para programar el horario.</Notice>
      )}
      {!activeRooms.length && <Notice>Registra un aula activa para programar el horario.</Notice>}
      <WeeklySchedule title={record ? `Horario semanal · ${record.name}` : "Horario semanal"}
        blocks={scheduleLabels(blocks, visible)} courses={usableCourses} range={scheduleRange(record, shift)}
        selectedBlockKey={selectedKey} onPlace={place} onEditBlock={(key) => selectBlock(key, true)} />
      {validation && <Notice error>{validation}</Notice>}
      {incomplete.some(({ key }) => key !== selectedKey) && (
        <div className="academic-options">
          {incomplete.map((block, index) => (
            <button className="textlink" type="button" key={block.key} onClick={() => selectBlock(block.key, true)}>
              Completar bloque pendiente {index + 1}
            </button>
          ))}
        </div>
      )}
      <button className="btn outline small academic-add-block" type="button" onClick={() => {
        setValidation("");
        addBlock({}, true);
      }}>
        Agregar bloque por horas
      </button>
      {selected && (
        <ScheduleEditor key={selected.key} editorRef={blockEditor} block={selected}
          courses={usableCourses} rooms={activeRooms} occupied={selectedOccupied} teachers={eligibleTeachers} onChange={(update) => {
            if (Object.hasOwn(update, "courseId")) {
              const course = usableCourses.find(({ id }) => id === Number(update.courseId));
              if (!course?.teacherIds?.includes(selected.teacherId)) update = { ...update, teacherId: "", teacher: null };
            }
            edit(selected.key, update);
          }} onRemove={() => {
            setBlocks((items) => items.filter((item) => item.key !== selected.key));
            setSelectedKey(null);
            setValidation("");
          }} />
      )}
    </form>
  );
}

function ScheduleEditor({ editorRef, block, courses, rooms, occupied, teachers, onChange, onRemove }) {
  const unavailableTeacher = block.teacherId && !teachers.some(({ id }) => id === block.teacherId);
  return (
    <fieldset className="academic-fieldset academic-block">
      <legend ref={editorRef} tabIndex={-1}>Editar bloque</legend>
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
            {rooms.map((room) => (
              <option key={room.id} value={room.id}>
                {room.name} · {room.capacity} plazas{occupied.has(room.id) && " · Ocupada en este horario"}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Docente">
          <select value={block.teacherId ?? ""} onChange={(event) => onChange({ teacherId: event.target.value, teacher: null })}>
            <option value="">Sin asignar</option>
            {unavailableTeacher && <option value={block.teacherId}>{block.teacher ? fullName(block.teacher) : "Docente"} (no disponible)</option>}
            {teachers.map((teacher) => <option key={teacher.id} value={teacher.id}>{fullName(teacher)}</option>)}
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
      {occupied.has(Number(block.roomId)) && <Notice error>El aula está ocupada en este horario. Elige otra aula o cambia el bloque.</Notice>}
      {block.courseId && !teachers.length && !unavailableTeacher && <p>Asigna docentes a este curso desde el catálogo de Cursos.</p>}
      <button className="textlink" type="button" onClick={onRemove}>Quitar bloque</button>
    </fieldset>
  );
}
