import { isArgentina, readMeeting } from "@/lib/meeting";

export const MAX_IDEA_LENGTH = 500;

/**
 * Deja el número listo para wa.me. Con 10 dígitos asume un celular argentino
 * escrito con código de área. Devuelve null si no alcanza para llamar.
 */
export function normalizePhone(value: string): string | null {
  const international = /^\s*(\+|00)/.test(value);
  let digits = value.replace(/\D/g, "").replace(/^0+/, "");
  if (!international && digits.length === 10) digits = `549${digits}`;
  return digits.length >= 11 && digits.length <= 15 ? digits : null;
}

/**
 * Fuera de Argentina hace falta el código de país: sin él, un número de 10
 * dígitos de otro país se guardaría como argentino.
 */
export function needsCountryCode(value: string): boolean {
  const { timeZone } = Intl.DateTimeFormat().resolvedOptions();
  return !isArgentina(timeZone) && !/^\s*(\+|00)/.test(value);
}

export type Lead = { name: string; phone: string; when: string; idea: string };

export function readLead(raw: Record<string, unknown>): Lead | null {
  const name =
    typeof raw.name === "string" ? raw.name.replace(/\s+/g, " ").trim().slice(0, 60) : "";
  const phone = typeof raw.phone === "string" ? normalizePhone(raw.phone.slice(0, 30)) : null;
  const when = readMeeting(raw);
  const idea = typeof raw.idea === "string" ? raw.idea.trim().slice(0, MAX_IDEA_LENGTH) : "";
  return name.length >= 2 && phone && when ? { name, phone, when, idea } : null;
}
