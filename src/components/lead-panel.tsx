"use client";

import { track } from "@vercel/analytics";
import { useState, type FormEvent } from "react";
import { WhatsappIcon } from "@/components/whatsapp-icon";
import { WhatsappLink } from "@/components/whatsapp-link";
import { site } from "@/content/site";
import { encodeApp, featureNames, type AppConfig } from "@/lib/app-config";
import { normalizePhone } from "@/lib/lead";
import { buildWhatsappUrl } from "@/lib/whatsapp";

const { lead: copy, builder } = site;

const label = "mb-2 block font-extrabold";
const field = "h-13 w-full rounded-xl bg-fondo px-4 text-lg";

type Status = "idle" | "sending" | "error" | "phone";
type Result = { saved: boolean; name: string; origin: string; qr: string };

export function LeadPanel({ app, whatsappNumber }: { app: AppConfig; whatsappNumber: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [result, setResult] = useState<Result | null>(null);
  const code = encodeApp(app);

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
        body: JSON.stringify({ ...data, code }),
      });
      if (!response.ok) throw new Error(String(response.status));
      const { saved } = (await response.json()) as { saved: boolean };
      const { renderSVG } = await import("uqr");
      const { origin } = window.location;
      const qr = renderSVG(`${origin}/demo/${code}`, { border: 1 });
      setResult({ saved, name: String(data.name).trim(), origin, qr });
      setStatus("idle");
      track("lead", { saved });
    } catch {
      setStatus("error");
    }
  }

  return (
    <div
      id="llevatela"
      className="mt-16 grid scroll-mt-24 gap-10 rounded-2xl bg-blanco p-6 sm:p-10 lg:grid-cols-[1fr_1.25fr] lg:gap-16"
    >
      <div>
        <h3 className="text-3xl leading-[1.05] font-extrabold tracking-tighter text-balance sm:text-5xl">
          {result ? copy.doneTitle : copy.title}
        </h3>
        <p className="mt-4 text-lg leading-relaxed">{result ? copy.doneLead : copy.lead}</p>
      </div>

      {result ? (
        <Done app={app} code={code} result={result} whatsappNumber={whatsappNumber} />
      ) : (
        <form onSubmit={submit} className="space-y-6">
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

type DoneProps = { app: AppConfig; code: string; result: Result; whatsappNumber: string };

function Done({ app, code, result, whatsappNumber }: DoneProps) {
  const [copied, setCopied] = useState(false);
  const url = `${result.origin}/demo/${code}`;
  const { message } = builder;
  const text = [
    `${message.intro} ${message.me} ${result.name}.`,
    app.name && `${message.name}: ${app.name}`,
    `${message.type}: ${app.type.name}`,
    app.features.length > 0 && `${message.features}: ${featureNames(app.features)}`,
    `${message.demo}: ${url}`,
  ]
    .filter(Boolean)
    .join("\n");

  async function share() {
    try {
      if (navigator.share) {
        await navigator.share({ title: app.name || builder.namePlaceholder, url });
      } else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
      }
      track("demo_share");
    } catch {
      // La persona cerró el menú de compartir.
    }
  }

  return (
    <div role="status" className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8">
      <div className="hidden shrink-0 md:block">
        {/* El SVG lo genera uqr a partir de nuestra propia URL. */}
        <div className="size-52" dangerouslySetInnerHTML={{ __html: result.qr }} />
        <p className="mt-2 max-w-52 text-center text-sm">{copy.qr}</p>
      </div>
      <div className="grow space-y-3">
        <a href={url} target="_blank" className="button w-full bg-azul text-blanco hover:bg-tinta">
          {copy.open}
        </a>
        <button
          type="button"
          onClick={share}
          className="button w-full cursor-pointer bg-cielo hover:bg-tinta hover:text-blanco"
        >
          {copied ? copy.copied : copy.share}
        </button>
        <WhatsappLink
          href={buildWhatsappUrl(whatsappNumber, text)}
          origin="demo"
          className={`button w-full gap-3 px-3 ${result.saved ? "border-2 border-tinta hover:bg-tinta hover:text-blanco" : "bg-rojo text-blanco hover:bg-tinta"}`}
        >
          <WhatsappIcon className="size-6 shrink-0" />
          {copy.whatsapp}
        </WhatsappLink>
        <p className={result.saved ? "leading-relaxed" : "leading-relaxed font-extrabold"}>
          {result.saved ? copy.saved : copy.notSaved}
        </p>
        <p className="text-sm leading-relaxed">{copy.install}</p>
      </div>
    </div>
  );
}
