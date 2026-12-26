"use client";

import { track } from "@vercel/analytics";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { WhatsappIcon } from "@/components/whatsapp-icon";
import { WhatsappLink } from "@/components/whatsapp-link";
import { site } from "@/content/site";
import { MAX_IDEA_LENGTH, normalizePhone } from "@/lib/lead";
import { buildWhatsappUrl } from "@/lib/whatsapp";

const { lead: copy } = site;

const label = "mb-2 block font-extrabold";
const field = "h-13 w-full rounded-xl bg-fondo px-4 text-lg";

type Status = "idle" | "sending" | "error" | "phone";
type Result = { saved: boolean; name: string };

export function LeadForm({ whatsappNumber }: { whatsappNumber: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [result, setResult] = useState<Result | null>(null);
  const section = useRef<HTMLElement>(null);

  // En el celular el botón queda lejos del título: se vuelve arriba para ver la confirmación.
  useEffect(() => {
    if (result) section.current?.scrollIntoView();
  }, [result]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const data = Object.fromEntries(new FormData(event.currentTarget));
    if (!normalizePhone(String(data.phone))) {
      setStatus("phone");
      document.getElementById("lead-phone")?.focus();
      return;
    }
    setStatus("sending");

    try {
      const response = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error(String(response.status));
      const { saved } = (await response.json()) as { saved: boolean };
      setResult({ saved, name: String(data.name).trim() });
      setStatus("idle");
      track("lead", { saved });
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      ref={section}
      id="contanos"
      aria-labelledby="contanos-titulo"
      className="scroll-mt-0 bg-cielo py-20 sm:py-28"
    >
      <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <div role="status">
          <h2
            id="contanos-titulo"
            className="text-[2.5rem] leading-[1.05] font-extrabold tracking-tighter text-balance sm:text-6xl"
          >
            {!result ? copy.title : result.saved ? copy.doneTitle : copy.notSavedTitle}
          </h2>
          <p className="mt-4 text-lg leading-relaxed sm:text-xl">
            {!result ? copy.lead : result.saved ? copy.saved : copy.notSaved}
          </p>
        </div>

        {result ? (
          <WhatsappLink
            href={buildWhatsappUrl(whatsappNumber, `${copy.message} ${result.name}.`)}
            origin="formulario"
            className="button min-h-16 gap-3 self-center bg-rojo text-lg text-blanco hover:bg-tinta"
          >
            <WhatsappIcon className="size-6 shrink-0" />
            {copy.whatsapp}
          </WhatsappLink>
        ) : (
          <form onSubmit={submit} className="space-y-6 rounded-2xl bg-blanco p-6 sm:p-10">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="lead-name" className={label}>
                  {copy.name}
                </label>
                <input
                  id="lead-name"
                  name="name"
                  autoComplete="name"
                  required
                  minLength={2}
                  maxLength={60}
                  className={field}
                />
              </div>
              <div>
                <label htmlFor="lead-phone" className={label}>
                  {copy.phone}
                </label>
                <input
                  id="lead-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  maxLength={30}
                  placeholder={copy.phonePlaceholder}
                  aria-invalid={status === "phone"}
                  aria-describedby={status === "phone" ? "lead-phone-error" : undefined}
                  onChange={() => status === "phone" && setStatus("idle")}
                  className={`${field} placeholder:text-tinta/65`}
                />
                {status === "phone" && (
                  <p
                    id="lead-phone-error"
                    role="alert"
                    className="mt-2 text-sm font-extrabold text-rojo"
                  >
                    {copy.phoneError}
                  </p>
                )}
              </div>
            </div>
            <Options name="stage" title={copy.stage} options={copy.stages} />
            <Options name="timing" title={copy.timing} options={copy.timings} />
            <div>
              <label htmlFor="lead-idea" className="block font-extrabold">
                {copy.idea}
              </label>
              <p id="lead-idea-hint" className="mt-1 mb-2 text-sm">
                {copy.ideaHint}
              </p>
              <textarea
                id="lead-idea"
                name="idea"
                rows={3}
                maxLength={MAX_IDEA_LENGTH}
                aria-describedby="lead-idea-hint"
                className="block w-full rounded-xl bg-fondo px-4 py-3 text-lg"
              />
            </div>
            <div className="absolute -left-[9999px]" aria-hidden="true">
              <label>
                Website
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <button
              type="submit"
              aria-disabled={status === "sending"}
              className="button min-h-16 w-full cursor-pointer bg-rojo text-lg text-blanco hover:bg-tinta aria-disabled:cursor-wait aria-disabled:bg-tinta"
            >
              {status === "sending" ? copy.sending : copy.submit}
            </button>
            {status === "error" && (
              <p role="alert" className="font-extrabold">
                {copy.error}
              </p>
            )}
            <p className="text-sm leading-relaxed">
              {copy.consent}{" "}
              <a href="/privacidad" className="underline underline-offset-2">
                {copy.privacyLink}
              </a>
            </p>
          </form>
        )}
      </div>
    </section>
  );
}

function Options({
  name,
  title,
  options,
}: {
  name: string;
  title: string;
  options: readonly string[];
}) {
  return (
    <fieldset>
      <legend className={label}>{title}</legend>
      <div className="flex flex-wrap gap-2.5">
        {options.map((option) => (
          <label key={option} className="relative">
            <input type="radio" name={name} value={option} required className="peer sr-only" />
            <span className="flex min-h-12 cursor-pointer items-center rounded-xl bg-fondo px-4 transition-colors peer-checked:bg-tinta peer-checked:font-extrabold peer-checked:text-blanco peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-azul hover:bg-cielo">
              {option}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
