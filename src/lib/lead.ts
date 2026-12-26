import { site } from "@/content/site";

const { stages, timings } = site.lead;

export const MAX_IDEA_LENGTH = 500;

/**
 * Deja el número listo para wa.me. Con 10 dígitos asume un celular argentino
 * escrito con código de área. Devuelve null si no alcanza para llamar.
 */
export function normalizePhone(value: string): string | null {
  const international = value.trim().startsWith("+");
  let digits = value.replace(/\D/g, "").replace(/^0+/, "");
  if (!international && digits.length === 10) digits = `549${digits}`;
  return digits.length >= 11 && digits.length <= 15 ? digits : null;
}

export type Lead = { name: string; phone: string; stage: string; timing: string; idea: string };

export function readLead(raw: Record<string, unknown>): Lead | null {
  const name =
    typeof raw.name === "string" ? raw.name.replace(/\s+/g, " ").trim().slice(0, 60) : "";
  const phone = typeof raw.phone === "string" ? normalizePhone(raw.phone.slice(0, 30)) : null;
  const stage = stages.find((option) => option === raw.stage);
  const timing = timings.find((option) => option === raw.timing);
  const idea = typeof raw.idea === "string" ? raw.idea.trim().slice(0, MAX_IDEA_LENGTH) : "";
  return name.length >= 2 && phone && stage && timing ? { name, phone, stage, timing, idea } : null;
}
