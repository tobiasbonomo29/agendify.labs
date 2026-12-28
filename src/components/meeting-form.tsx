"use client";

import { track } from "@vercel/analytics";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { WhatsappIcon } from "@/components/whatsapp-icon";
import { WhatsappLink } from "@/components/whatsapp-link";
import { site } from "@/content/site";
import { MAX_IDEA_LENGTH, needsCountryCode, normalizePhone } from "@/lib/lead";
import {
  AGENCY_TIME_ZONE,
  addDays,
  describeSlot,
  formatDay,
  formatMonth,
  isArgentina,
  monthCells,
  slotsByDay,
  todayInBuenosAires,
  zoneName,
  type Slot,
} from "@/lib/meeting";
import { sendContact } from "@/lib/send-contact";
import { buildWhatsappUrl } from "@/lib/whatsapp";

const { meeting: copy } = site;

type Status = "idle" | "sending" | "error" | "phone" | "abroad" | "date";
type Result = { saved: boolean; name: string; when: string; agencyWhen: string };

const noUpdates = () => () => {};
const localTimeZone = () => Intl.DateTimeFormat().resolvedOptions().timeZone;

export function MeetingForm({ whatsappNumber }: { whatsappNumber: string }) {
  // La página es estática: el día y la zona horaria se conocen recién en el navegador.
  const today = useSyncExternalStore(noUpdates, todayInBuenosAires, () => null);
  const timeZone = useSyncExternalStore(noUpdates, localTimeZone, () => AGENCY_TIME_ZONE);
  const slots = useMemo(() => (today ? slotsByDay(today, timeZone) : null), [today, timeZone]);
  const [day, setDay] = useState<string | null>(null);
  const [hour, setHour] = useState<string | null>(null);
  const daySlots = (day && slots?.get(day)) || [];
  // Al cambiar de día se conserva la hora elegida, si también está libre ese día.
  const slot = daySlots.find((option) => option.hour === hour);
  const [status, setStatus] = useState<Status>("idle");
  const [result, setResult] = useState<Result | null>(null);
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    if (result) section.current?.scrollIntoView();
  }, [result]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    if (!slot) {
      setStatus("date");
      return;
    }
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const abroad = needsCountryCode(String(data.phone));
    if (abroad || !normalizePhone(String(data.phone))) {
      setStatus(abroad ? "abroad" : "phone");
      document.getElementById("meeting-phone")?.focus();
      return;
    }
    setStatus("sending");
    try {
      const saved = await sendContact({
        ...data,
        instant: slot.instant,
        timeZone,
      });
      setResult({
        saved,
        name: String(data.name).trim(),
        when: describeSlot(slot.instant, timeZone),
        agencyWhen: isArgentina(timeZone)
          ? ""
          : ` En Buenos Aires: ${describeSlot(slot.instant, AGENCY_TIME_ZONE)}.`,
      });
      setStatus("idle");
      track("meeting", { saved });
    } catch {
      setStatus("error");
    }
  }

  const phoneError = status === "phone" || status === "abroad";

  function clear(...errors: Status[]) {
    if (errors.includes(status)) setStatus("idle");
  }

  const field = "mt-2 block min-h-13 w-full rounded-xl border border-gris bg-blanco px-4 text-lg";

  return (
    <section
      ref={section}
      id="reunion"
      aria-labelledby="reunion-titulo"
      className="relative bg-fondo py-20 sm:py-32"
    >
      <div className="container-page">
        {/* Link que ya se compartió en redes: tiene que seguir funcionando. */}
        <span id="contanos" className="absolute top-0" />
        <div role="status">
          <h2
            id="reunion-titulo"
            className="max-w-3xl text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.05] font-extrabold tracking-tighter text-balance"
          >
            {!result ? copy.title : result.saved ? copy.doneTitle : copy.notSavedTitle}
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gris sm:text-xl sm:leading-relaxed">
            {!result ? (
              copy.text
            ) : result.saved ? (
              <>
                <strong className="font-extrabold text-tinta first-letter:uppercase">
                  {result.when}.
                </strong>{" "}
                {copy.saved}
              </>
            ) : (
              copy.notSaved
            )}
          </p>
        </div>

        {result ? (
          <WhatsappLink
            href={buildWhatsappUrl(
              whatsappNumber,
              `${copy.message} ${result.when}. Soy ${result.name}.${result.agencyWhen}`,
            )}
            origin="reunion"
            className="button mt-10 min-h-16 gap-3 bg-azul text-lg text-blanco hover:bg-tinta"
          >
            <WhatsappIcon className="size-6 shrink-0" />
            {copy.whatsapp}
          </WhatsappLink>
        ) : (
          <form onSubmit={submit} className="mt-10 grid gap-10 sm:mt-14 lg:grid-cols-2 lg:gap-16">
            <Calendar
              slots={slots}
              selected={day}
              onSelect={(value) => {
                setDay(value);
                clear("date");
              }}
            />
            <div>
              <fieldset>
                <legend className="font-extrabold">
                  {copy.hour}{" "}
                  {today && <span className="font-medium text-gris">({zoneName(timeZone)})</span>}
                </legend>
                <div className="mt-3 grid min-h-26 grid-cols-4 content-start gap-2">
                  {!day && <p className="col-span-4 text-gris">{copy.pickDay}</p>}
                  {daySlots.map(({ instant, hour: option }) => (
                    <button
                      key={instant}
                      type="button"
                      aria-pressed={hour === option}
                      onClick={() => {
                        setHour(option);
                        clear("date");
                      }}
                      className="min-h-12 cursor-pointer rounded-xl border border-linea bg-blanco font-extrabold transition-colors hover:border-azul aria-pressed:border-azul aria-pressed:bg-azul aria-pressed:text-blanco"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </fieldset>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <label className="font-extrabold">
                  {copy.name}
                  <input
                    name="name"
                    autoComplete="name"
                    required
                    minLength={2}
                    maxLength={60}
                    className={`${field} font-medium`}
                  />
                </label>
                <label className="font-extrabold">
                  {copy.phone}
                  <input
                    name="phone"
                    id="meeting-phone"
                    type="tel"
                    placeholder={
                      isArgentina(timeZone) ? copy.phonePlaceholder : copy.phoneAbroadPlaceholder
                    }
                    autoComplete="tel"
                    required
                    maxLength={30}
                    aria-invalid={phoneError}
                    aria-describedby={phoneError ? "meeting-error" : undefined}
                    onChange={() => clear("phone", "abroad")}
                    className={`${field} font-medium placeholder:text-gris`}
                  />
                </label>
              </div>
              <label className="mt-5 block font-extrabold">
                {copy.idea} <span className="font-medium text-gris">{copy.ideaHint}</span>
                <textarea
                  name="idea"
                  rows={3}
                  maxLength={MAX_IDEA_LENGTH}
                  className={`${field} resize-none py-3 font-medium`}
                />
              </label>
              <div className="absolute -left-[9999px]" aria-hidden="true">
                <label>
                  Website
                  <input name="website" tabIndex={-1} autoComplete="off" />
                </label>
              </div>
              {(status === "date" || phoneError || status === "error") && (
                <p id="meeting-error" role="alert" className="mt-5 font-extrabold text-rojo">
                  {status === "date"
                    ? copy.dateError
                    : status === "abroad"
                      ? copy.phoneAbroadError
                      : status === "phone"
                        ? copy.phoneError
                        : copy.error}
                </p>
              )}
              <button
                type="submit"
                aria-disabled={status === "sending"}
                className="button mt-6 min-h-16 w-full cursor-pointer bg-azul text-lg text-blanco hover:bg-tinta aria-disabled:cursor-wait aria-disabled:bg-tinta"
              >
                {status === "sending" ? copy.sending : copy.submit}
              </button>
              <p aria-live="polite" className="mt-4 min-h-6 text-center text-gris">
                {slot ? describeSlot(slot.instant, timeZone) : ""}
              </p>
              <p className="mt-1 text-center text-sm leading-relaxed">
                {copy.consent}{" "}
                <a href="/privacidad" className="underline underline-offset-2">
                  {copy.privacyLink}
                </a>
              </p>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

type CalendarProps = {
  slots: Map<string, Slot[]> | null;
  selected: string | null;
  onSelect: (day: string) => void;
};

const nextMonth = (month: string) => addDays(`${month}-28`, 7).slice(0, 7);
const previousMonth = (month: string) => addDays(`${month}-01`, -1).slice(0, 7);

function Calendar({ slots, selected, onSelect }: CalendarProps) {
  const [chosenMonth, setMonth] = useState<string | null>(null);
  const frame =
    "min-h-[27rem] rounded-2xl border border-linea bg-blanco p-3 sm:min-h-[30rem] sm:p-6";

  if (!slots) return <div className={frame} />;

  const days = [...slots.keys()].sort();
  const first = days[0].slice(0, 7);
  const last = days[days.length - 1].slice(0, 7);
  const month = chosenMonth ?? first;
  const arrow =
    "grid size-11 cursor-pointer place-items-center rounded-full transition-colors hover:bg-cielo disabled:cursor-default disabled:text-linea disabled:hover:bg-transparent";

  return (
    <div role="group" aria-label={copy.day} className={frame}>
      <div className="flex items-center justify-between">
        <p aria-live="polite" className="pl-2 text-lg font-extrabold first-letter:uppercase">
          {formatMonth(month)}
        </p>
        <div className="flex">
          <button
            type="button"
            aria-label={copy.previous}
            disabled={month <= first}
            onClick={() => setMonth(previousMonth(month))}
            className={arrow}
          >
            <Chevron className="rotate-180" />
          </button>
          <button
            type="button"
            aria-label={copy.next}
            disabled={month >= last}
            onClick={() => setMonth(nextMonth(month))}
            className={arrow}
          >
            <Chevron />
          </button>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="mt-2 grid grid-cols-7 text-center text-sm leading-10 text-gris"
      >
        {copy.weekdayNames.map((name) => (
          <span key={name}>{name}</span>
        ))}
      </div>
      <div className="grid grid-cols-7 place-items-center gap-y-1">
        {monthCells(month).map((day, index) =>
          day && slots.has(day) ? (
            <button
              key={day}
              type="button"
              aria-label={formatDay(day)}
              aria-pressed={day === selected}
              onClick={() => onSelect(day)}
              className="grid size-10 cursor-pointer place-items-center rounded-full bg-cielo font-extrabold transition-colors hover:bg-azul hover:text-blanco aria-pressed:bg-azul aria-pressed:text-blanco sm:size-13"
            >
              {Number(day.slice(8))}
            </button>
          ) : (
            <span
              key={day ?? `vacio-${index}`}
              aria-hidden="true"
              className="grid size-10 place-items-center text-gris sm:size-13"
            >
              {day && Number(day.slice(8))}
            </span>
          ),
        )}
      </div>
    </div>
  );
}

function Chevron({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`size-5 ${className ?? ""}`}
      aria-hidden="true"
    >
      <path d="m9 5 7 7-7 7" />
    </svg>
  );
}
