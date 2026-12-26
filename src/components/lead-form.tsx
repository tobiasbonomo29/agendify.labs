"use client";

import { track } from "@vercel/analytics";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { WhatsappIcon } from "@/components/whatsapp-icon";
import { WhatsappLink } from "@/components/whatsapp-link";
import { site } from "@/content/site";
import { MAX_IDEA_LENGTH, normalizePhone } from "@/lib/lead";
import { buildWhatsappUrl } from "@/lib/whatsapp";

const { lead: copy } = site;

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
      className="scroll-mt-0 bg-blanco py-20 sm:py-32"
    >
      <div className="container-page">
        <div role="status">
          <h2
            id="contanos-titulo"
            className={
              result
                ? "text-[clamp(2.75rem,8vw,6rem)] leading-[0.95] font-extrabold tracking-tighter text-balance"
                : "text-xl font-extrabold tracking-tight text-azul sm:text-2xl"
            }
          >
            {!result ? copy.title : result.saved ? copy.doneTitle : copy.notSavedTitle}
          </h2>
          {result && (
            <p className="mt-5 max-w-2xl text-xl leading-relaxed">
              {result.saved ? copy.saved : copy.notSaved}
            </p>
          )}
        </div>

        {result ? (
          <WhatsappLink
            href={buildWhatsappUrl(whatsappNumber, `${copy.message} ${result.name}.`)}
            origin="formulario"
            className="button mt-10 min-h-16 gap-3 bg-rojo text-lg text-blanco hover:bg-tinta"
          >
            <WhatsappIcon className="size-6 shrink-0" />
            {copy.whatsapp}
          </WhatsappLink>
        ) : (
          <form onSubmit={submit} className="mt-5">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-3 text-[clamp(1.75rem,5.6vw,4.25rem)] leading-tight font-extrabold tracking-tighter sm:gap-x-5 sm:gap-y-5">
              <span aria-hidden="true">{copy.hello}</span>
              <input
                name="name"
                id="lead-name"
                aria-label={copy.name}
                placeholder={copy.namePlaceholder}
                autoComplete="name"
                required
                minLength={2}
                maxLength={60}
                className="blank w-full sm:w-auto sm:min-w-0 sm:flex-1"
              />
              <Choice
                name="stage"
                label={copy.stage}
                placeholder={copy.stagePlaceholder}
                options={copy.stages}
                className="w-full"
              />
              <span aria-hidden="true">{copy.start}</span>
              <Choice
                name="timing"
                label={copy.timing}
                placeholder={copy.timingPlaceholder}
                options={copy.timings}
                className="w-full lg:w-auto lg:flex-1"
              />
              <span aria-hidden="true">{copy.write}</span>
              <input
                name="phone"
                id="lead-phone"
                type="tel"
                aria-label={copy.phone}
                placeholder={copy.phonePlaceholder}
                autoComplete="tel"
                required
                maxLength={30}
                aria-invalid={status === "phone"}
                aria-describedby={status === "phone" ? "lead-phone-error" : undefined}
                onChange={() => status === "phone" && setStatus("idle")}
                className="blank w-full sm:w-auto sm:min-w-0 sm:flex-1"
              />
            </div>
            {status === "phone" && (
              <p
                id="lead-phone-error"
                role="alert"
                className="mt-4 text-lg font-extrabold text-rojo"
              >
                {copy.phoneError}
              </p>
            )}
            <div className="mt-10 grid gap-8 sm:mt-14 lg:grid-cols-2 lg:items-end lg:gap-16">
              <div>
                <label htmlFor="lead-idea" className="text-xl font-extrabold tracking-tight">
                  {copy.idea}
                </label>
                <p id="lead-idea-hint" className="mt-1 mb-3">
                  {copy.ideaHint}
                </p>
                <div className="pencil-box rounded-2xl">
                  <textarea
                    id="lead-idea"
                    name="idea"
                    rows={4}
                    maxLength={MAX_IDEA_LENGTH}
                    aria-describedby="lead-idea-hint"
                    className="relative block w-full resize-none rounded-2xl bg-transparent p-5 text-lg"
                  />
                </div>
              </div>
              <div>
                <div className="absolute -left-[9999px]" aria-hidden="true">
                  <label>
                    Website
                    <input name="website" tabIndex={-1} autoComplete="off" />
                  </label>
                </div>
                <button
                  type="submit"
                  aria-disabled={status === "sending"}
                  className="button min-h-20 w-full cursor-pointer bg-rojo text-xl text-blanco hover:bg-tinta aria-disabled:cursor-wait aria-disabled:bg-tinta sm:text-2xl"
                >
                  {status === "sending" ? copy.sending : copy.submit}
                </button>
                {status === "error" && (
                  <p role="alert" className="mt-4 font-extrabold">
                    {copy.error}
                  </p>
                )}
                <p className="mt-4 text-sm leading-relaxed">
                  {copy.consent}{" "}
                  <a href="/privacidad" className="underline underline-offset-2">
                    {copy.privacyLink}
                  </a>
                </p>
              </div>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

type ChoiceProps = {
  name: string;
  label: string;
  placeholder: string;
  options: readonly string[];
  className: string;
};

/** Lista nativa del navegador, con aspecto de renglón para completar. */
function Choice({ name, label, placeholder, options, className }: ChoiceProps) {
  return (
    <select
      name={name}
      id={`lead-${name}`}
      aria-label={label}
      required
      defaultValue=""
      className={`blank cursor-pointer ${className}`}
    >
      <option value="" disabled>
        {placeholder}
      </option>
      {options.map((option) => (
        <option key={option}>{option}</option>
      ))}
    </select>
  );
}
