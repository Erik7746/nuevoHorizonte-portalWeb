import { createHash } from "node:crypto";

export function fail(status, message) {
  throw Object.assign(new Error(message), { status });
}
export function field(value, label, { max = 120, optional = false } = {}) {
  if (optional && (value === undefined || value === null || value === ""))
    return "";
  if (typeof value !== "string" || !value.trim() || value.trim().length > max) {
    fail(422, "Revisa el campo " + label + ".");
  }
  return value.trim();
}
export function emailAddress(value) {
  const email = field(value, "correo", { max: 254 }).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    fail(422, "Ingresa un correo válido.");
  return email;
}
export function phoneNumber(value) {
  const phone = field(value, "celular").replace(/[ -]/g, "");
  if (!/^\+?\d{9,15}$/.test(phone)) fail(422, "Ingresa un celular válido.");
  return phone;
}
export function civilDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value))
    fail(422, "Revisa la fecha de nacimiento.");
  const date = new Date(value + "T00:00:00Z");
  if (
    !Number.isFinite(+date) ||
    date.toISOString().slice(0, 10) !== value ||
    date >= new Date()
  )
    fail(422, "Revisa la fecha de nacimiento.");
  return date;
}
export function isMinor(birthday) {
  const today = new Date(Date.now() - 5 * 3600000);
  const adultOn = new Date(birthday);
  adultOn.setUTCFullYear(adultOn.getUTCFullYear() + 18);
  return adultOn > today;
}
export const hash = (value) => createHash("sha256").update(value).digest("hex");
export const profileFields = {
  id: true,
  role: true,
  email: true,
  dni: true,
  name: true,
  surname: true,
  school: true,
  verifiedAt: true,
  birthday: true,
  guardianApprovedAt: true,
};
