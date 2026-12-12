import { useId, useRef, useState } from "react";
import { GripVertical, Pencil, Plus } from "lucide-react";
import { clock } from "./api.js";
import "./weekly-schedule.css";

const weekdays = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
const workweek = [1, 2, 3, 4, 5];
const week = [...workweek, 6, 0];
const defaultRange = { fromMin: 450, untilMin: 750 };

function minutes(value) {
  const [hours, mins] = (value || "").split(":");
  return hours && mins ? Number(hours) * 60 + Number(mins) : NaN;
}

function sameSource(first, second) {
  return first?.type === second.type && (second.type === "course"
    ? first.courseId === second.courseId
    : first.blockKey === second.blockKey && first.day === second.day);
}

export function WeeklySchedule({
  title = "Horario semanal",
  blocks,
  courses = [],
  range,
  onPlace,
  onEditBlock,
  selectedBlockKey,
}) {
  const titleId = useId();
  const palette = useRef(null);
  const [selection, setSelection] = useState(null);
  const [showWeekend, setShowWeekend] = useState(false);
  const [hovered, setHovered] = useState("");
  const dragging = useRef(null);
  const editable = Boolean(onPlace);
  const planned = blocks.flatMap((block) => {
    const fromMin = block.start === undefined ? block.fromMin : minutes(block.start);
    const untilMin = block.end === undefined ? block.untilMin : block.end === "00:00" ? 1440 : minutes(block.end);
    if (!block.courseId || !block.days.length || !(fromMin < untilMin)) return [];
    const course = courses.find(({ id }) => Number(id) === Number(block.courseId));
    return [{ ...block, fromMin, untilMin, courseName: block.courseName ?? block.course?.name ?? course?.name ?? "Curso" }];
  });
  const hasWeekend = [...planned.flatMap((block) => block.days), ...(range?.days ?? [])]
    .some((day) => !workweek.includes(day));
  const days = showWeekend || hasWeekend ? week : workweek;
  const bounds = range?.fromMin < range?.untilMin ? range : defaultRange;
  const startTimes = new Set(planned.map((block) => block.fromMin));
  if (editable) {
    for (let start = bounds.fromMin; start < bounds.untilMin; start += 60) startTimes.add(start);
  }
  const rows = [...startTimes].sort((first, second) => first - second);

  function select(source) {
    setSelection((active) => sameSource(active, source) ? null : source);
  }

  function startDrag(event, source, label) {
    dragging.current = source;
    event.dataTransfer.effectAllowed = source.type === "block" ? "move" : "copy";
    event.dataTransfer.setData("text/plain", label);
  }

  function endDrag() {
    dragging.current = null;
    setHovered("");
  }

  function place(source, target, keyboardCell) {
    if (onPlace(source, target) === false) return;
    setSelection(null);
    if (keyboardCell) {
      window.requestAnimationFrame(() => {
        keyboardCell.querySelector(".weekly-schedule-block-grip, .weekly-schedule-place")?.focus();
      });
    }
  }

  return (
    <section
      className="weekly-schedule"
      aria-labelledby={titleId}
      onKeyDown={(event) => {
        if (event.key === "Escape" && selection) {
          event.stopPropagation();
          setSelection(null);
        }
      }}
    >
      <div className="weekly-schedule-heading">
        <h4 id={titleId}>{title}</h4>
        {editable && !hasWeekend && (
          <button type="button" className="textlink" aria-expanded={showWeekend} onClick={() => setShowWeekend(!showWeekend)}>
            {showWeekend ? "Ocultar fin de semana" : "Mostrar fin de semana"}
          </button>
        )}
      </div>

      {editable && (
        <div className="weekly-schedule-palette">
          <p>Arrastra un curso o selecciónalo y elige una casilla sin clase. El aula se elige según la disponibilidad y el cupo del grupo.</p>
          {courses.length > 0 && (
            <ul ref={palette} aria-label="Cursos para programar">
              {courses.map((course) => {
                const source = { type: "course", courseId: course.id };
                return (
                  <li key={course.id}>
                    <button
                      type="button"
                      draggable
                      className="weekly-schedule-course"
                      aria-pressed={sameSource(selection, source)}
                      onClick={() => select(source)}
                      onDragStart={(event) => startDrag(event, source, course.name)}
                      onDragEnd={endDrag}
                    >
                      <GripVertical size={15} aria-hidden="true" /> {course.name}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
          {selection && (
            <button type="button" className="textlink" onClick={() => setSelection(null)}>
              Cancelar selección
            </button>
          )}
        </div>
      )}

      {rows.length ? (
        <div className="weekly-schedule-scroll" role="region" aria-labelledby={titleId} tabIndex={0}>
          <table className="weekly-schedule-grid" aria-labelledby={titleId}>
            <thead>
              <tr>
                <th scope="col">Hora</th>
                {days.map((day) => <th scope="col" key={day}>{weekdays[day]}</th>)}
              </tr>
            </thead>
            <tbody>
              {rows.map((fromMin, rowIndex) => {
                const end = Math.min(fromMin + 60, rows[rowIndex + 1] ?? 1440, fromMin < bounds.untilMin ? bounds.untilMin : 1440);
                const start = clock(fromMin);
                return (
                  <tr key={fromMin}>
                    <th scope="row">{start}</th>
                    {days.map((day) => {
                      const dayBlocks = planned.filter((block) => block.days.includes(day));
                      const events = dayBlocks.filter((block) => block.fromMin === fromMin);
                      const ongoing = dayBlocks.find((block) => block.fromMin < fromMin && fromMin < block.untilMin);
                      const cell = `${day}-${fromMin}`;
                      const cellLabel = `${weekdays[day]} ${start}`;
                      const target = { day, start, end: clock(end % 1440) };
                      if (events.length) target.occupied = { blockKey: events[0].key ?? events[0].id, day };
                      return (
                        <td
                          key={day}
                          className={hovered === cell ? "weekly-schedule-drop" : undefined}
                          onDragOver={editable && !ongoing ? (event) => {
                            if (!dragging.current) return;
                            event.preventDefault();
                            event.dataTransfer.dropEffect = dragging.current.type === "block" ? "move" : "copy";
                            setHovered(cell);
                          } : undefined}
                          onDrop={editable && !ongoing ? (event) => {
                            if (!dragging.current) return;
                            event.preventDefault();
                            const source = dragging.current;
                            endDrag();
                            place(source, target);
                          } : undefined}
                        >
                          {events.map((block) => {
                            const blockKey = block.key ?? block.id;
                            return (
                              <WeeklyBlock
                                key={blockKey}
                                block={block}
                                editable={editable}
                                source={{ type: "block", blockKey, day }}
                                selection={selection}
                                selectedBlockKey={selectedBlockKey}
                                cellLabel={cellLabel}
                                onSelect={select}
                                onEditBlock={onEditBlock}
                                onDragStart={startDrag}
                                onDragEnd={endDrag}
                              />
                            );
                          })}
                          {ongoing && (
                            <span className="weekly-schedule-ongoing" aria-label={`${ongoing.courseName} continúa hasta las ${clock(ongoing.untilMin)}`}>
                              Hasta {clock(ongoing.untilMin)}
                            </span>
                          )}
                          {editable && !ongoing && (!events.length || (selection && !sameSource(selection, { type: "block", ...target.occupied }))) && (
                            <button
                              type="button"
                              className="weekly-schedule-place"
                              aria-label={`Colocar en ${cellLabel}`}
                              onClick={(event) => {
                                if (selection) place(selection, target, event.detail === 0 ? event.currentTarget.parentElement : null);
                                else palette.current?.querySelector("button")?.focus();
                              }}
                              disabled={!selection && !courses.length}
                            >
                              <Plus size={15} aria-hidden="true" /> {selection ? "Colocar aquí" : "Sin clase"}
                            </button>
                          )}
                          {!editable && !ongoing && !events.length && <span className="weekly-schedule-empty">—</span>}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : <p>Este grupo aún tiene pendiente la programación por curso.</p>}
    </section>
  );
}

function WeeklyBlock({ block, editable, source, selection, selectedBlockKey, cellLabel, onSelect, onEditBlock, onDragStart, onDragEnd }) {
  const room = block.roomName ?? block.room?.name;
  const teacher = block.teacherName ?? (block.teacher && [block.teacher.name, block.teacher.surname].filter(Boolean).join(" "));
  const content = (
    <>
      <strong>{block.courseName}</strong>
      <span>{clock(block.fromMin)}–{clock(block.untilMin)}{room && ` · ${room}`}</span>
      {teacher && <span>{teacher}</span>}
    </>
  );
  const selected = selectedBlockKey === source.blockKey;
  return (
    <div className={"weekly-schedule-block" + (selected ? " weekly-schedule-block-selected" : "")}>
      {editable ? (
        <>
          <button
            type="button"
            className="weekly-schedule-block-grip"
            draggable
            aria-label={`Mover ${block.courseName}, ${cellLabel}`}
            aria-pressed={sameSource(selection, source)}
            onClick={() => onSelect(source)}
            onDragStart={(event) => onDragStart(event, source, block.courseName)}
            onDragEnd={onDragEnd}
          >
            <GripVertical size={15} aria-hidden="true" />
            <span className="weekly-schedule-block-copy">{content}</span>
          </button>
          {onEditBlock && (
            <button
              type="button"
              className="weekly-schedule-edit"
              aria-label={`Editar ${block.courseName}, ${cellLabel}`}
              onClick={() => onEditBlock(source.blockKey)}
            >
              <Pencil size={14} aria-hidden="true" />
            </button>
          )}
        </>
      ) : content}
    </div>
  );
}
