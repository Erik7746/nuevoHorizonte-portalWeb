import { useEffect, useState } from "react";

export async function api(path, options = {}) {
  const response = await fetch("/api/v1" + path, {
    ...options,
    credentials: "same-origin",
    headers: {
      "Content-Type": "application/json",
      "X-Portal-Request": "web",
      ...options.headers,
    },
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
  });
  if (response.status === 204) return null;
  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error("No se pudo conectar con el portal.");
  }
  if (!response.ok)
    throw Object.assign(
      new Error(data.message || "No se pudo completar la solicitud."),
      { status: response.status },
    );
  return data;
}
export function useResource(path, refresh = 0, pollMs = 0) {
  const [result, setResult] = useState({ key: null, data: null, error: null });
  const key = path + "#" + refresh;
  useEffect(() => {
    if (!path) return;
    const controller = new AbortController();
    let timer;
    async function load() {
      try {
        const data = await api(path, { signal: controller.signal });
        if (!controller.signal.aborted) setResult({ key, data, error: null });
      } catch (error) {
        if (!controller.signal.aborted) setResult({ key, data: null, error });
      } finally {
        if (pollMs && !controller.signal.aborted)
          timer = setTimeout(load, pollMs);
      }
    }
    load();
    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [key, path, pollMs]);
  return result.key === key ? result : { data: null, error: null };
}
export const money = (value) =>
  Number(value).toLocaleString("es-PE", { style: "currency", currency: "PEN" });
export const date = (value) =>
  new Date(value).toLocaleDateString("es-PE", {
    timeZone: "UTC",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
export const localTime = (value) =>
  new Date(value).toLocaleString("es-PE", {
    timeZone: "America/Lima",
    dateStyle: "medium",
    timeStyle: "short",
  });
export const clock = (min) =>
  String(Math.floor(min / 60)).padStart(2, "0") +
  ":" +
  String(min % 60).padStart(2, "0");
const scheduleTime = (g) =>
  g.days
    .map((day) => ["Do", "Lu", "Ma", "Mi", "Ju", "Vi", "Sá"][day])
    .join(" · ") +
  "  " +
  clock(g.fromMin) +
  "–" +
  clock(g.untilMin);
export function groupTime(group) {
  if (!group.schedules?.length) return scheduleTime(group);
  return group.schedules
    .map((block) => [block.course.name, block.room.name, scheduleTime(block)].join(" · "))
    .join(" / ");
}
export function panel(role) {
  return role === "ESTUDIANTE"
    ? "/estudiante"
    : role === "DOCENTE"
      ? "/docente"
      : "/gestion";
}
