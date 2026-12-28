import { site } from "@/content/site";

const { hours, weekdays, daysAhead, closed } = site.meeting.schedule;

const DAY_MS = 24 * 60 * 60 * 1000;

/** Los días viajan como texto (2026-12-30), así no cambian según la zona horaria del visitante. */
const toDate = (day: string) => new Date(`${day}T00:00:00Z`);
const toDay = (date: Date) => date.toISOString().slice(0, 10);

export const addDays = (day: string, amount: number) =>
  toDay(new Date(toDate(day).getTime() + amount * DAY_MS));

/** Día de la semana, de 0 (domingo) a 6 (sábado). */
export const weekday = (day: string) => toDate(day).getUTCDay();

export const AGENCY_TIME_ZONE = "America/Argentina/Buenos_Aires";

/** Argentina no cambia la hora en el año: siempre está 3 horas detrás de UTC. */
const AGENCY_OFFSET = "-03:00";

/** Día y hora de un instante en una zona horaria, por ejemplo 2026-12-30 y 15:00. */
export function toLocal(instant: string | Date, timeZone: string): { day: string; hour: string } {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date(instant));
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  return {
    day: `${get("year")}-${get("month")}-${get("day")}`,
    hour: `${get("hour")}:${get("minute")}`,
  };
}

export const todayInBuenosAires = () => toLocal(new Date(), AGENCY_TIME_ZONE).day;

export function isArgentina(timeZone: string): boolean {
  return /^America\/(Argentina\/|(Buenos_Aires|Catamarca|Cordoba|Jujuy|Mendoza|Rosario)$)/.test(
    timeZone,
  );
}

/** Nombre de la zona para mostrar: "hora de España". */
export function zoneName(timeZone: string): string {
  if (isArgentina(timeZone)) return "hora de Argentina";
  try {
    const parts = new Intl.DateTimeFormat("es-AR", {
      timeZone,
      timeZoneName: "shortGeneric",
    }).formatToParts(new Date());
    return parts.find((part) => part.type === "timeZoneName")?.value ?? "tu hora local";
  } catch {
    return "tu hora local";
  }
}

export type Slot = { instant: string; hour: string };

/**
 * Turnos agrupados por día del visitante. Se arman en hora de Buenos Aires y se
 * pasan a la suya, así que en países lejanos un turno puede caer en otro día.
 */
export function slotsByDay(today: string, timeZone: string): Map<string, Slot[]> {
  const result = new Map<string, Slot[]>();
  for (let amount = 1; amount <= daysAhead; amount++) {
    const agencyDay = addDays(today, amount);
    if (!isAvailable(agencyDay, today)) continue;
    for (const agencyHour of hours) {
      const instant = new Date(`${agencyDay}T${agencyHour}:00${AGENCY_OFFSET}`).toISOString();
      const { day, hour } = toLocal(instant, timeZone);
      result.set(day, [...(result.get(day) ?? []), { instant, hour }]);
    }
  }
  return result;
}

/** Se puede pedir desde mañana hasta `daysAhead` días después, salvo los días sin atención. */
function isAvailable(day: string, today: string): boolean {
  return (
    day > today &&
    day <= addDays(today, daysAhead) &&
    weekdays.some((open) => open === weekday(day)) &&
    !closed.some((date) => date === day)
  );
}

export function formatDay(day: string): string {
  return new Intl.DateTimeFormat("es-AR", {
    timeZone: "UTC",
    weekday: "long",
    day: "numeric",
    month: "long",
  })
    .format(toDate(day))
    .replace(",", "");
}

export function formatMonth(month: string): string {
  return new Intl.DateTimeFormat("es-AR", {
    timeZone: "UTC",
    month: "long",
    year: "numeric",
  }).format(toDate(`${month}-01`));
}

/** Casilleros del mes, de lunes a domingo. `null` completa la primera semana. */
export function monthCells(month: string): (string | null)[] {
  const first = `${month}-01`;
  const cells: (string | null)[] = Array(((weekday(first) + 6) % 7) as number).fill(null);
  for (let day = first; day.startsWith(month); day = addDays(day, 1)) cells.push(day);
  return cells;
}

/** Día y hora en palabras. Fuera de Argentina suma de dónde es la hora. */
export function describeSlot(instant: string, timeZone: string): string {
  const { day, hour } = toLocal(instant, timeZone);
  const zone = isArgentina(timeZone) ? "" : ` (${zoneName(timeZone)})`;
  return `${formatDay(day)} a las ${hour}${zone}`;
}

/** Valida en el servidor el turno elegido y lo escribe en hora de Buenos Aires y del cliente. */
export function readMeeting(raw: Record<string, unknown>): string | null {
  if (typeof raw.instant !== "string" || !/^[\d-]{10}T[\d:]{5}:00\.000Z$/.test(raw.instant)) {
    return null;
  }
  if (Number.isNaN(Date.parse(raw.instant))) return null;
  const { day, hour } = toLocal(raw.instant, AGENCY_TIME_ZONE);
  if (!hours.some((option) => option === hour) || !isAvailable(day, todayInBuenosAires())) {
    return null;
  }
  const agency = `${formatDay(day)} de ${day.slice(0, 4)}, ${hour} de Buenos Aires`;
  const timeZone = typeof raw.timeZone === "string" ? raw.timeZone : AGENCY_TIME_ZONE;
  try {
    return isArgentina(timeZone)
      ? agency
      : `${agency}. Para el cliente: ${describeSlot(raw.instant, timeZone)}`;
  } catch {
    return agency; // Zona horaria inválida: alcanza con la hora de Buenos Aires.
  }
}
