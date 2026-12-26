"use client";

import Link from "next/link";
import { useState, type FormEvent, type ReactNode } from "react";
import { site } from "@/content/site";
import { decodeApp, type FeatureId } from "@/lib/app-config";

const { demoApp: copy, builder } = site;

type Screen = "home" | FeatureId;
type Row = readonly [string, string];

const card = "rounded-2xl bg-blanco p-4";
const action =
  "min-h-13 w-full cursor-pointer rounded-xl px-4 font-extrabold text-blanco disabled:cursor-default disabled:opacity-60";

/** La app que armó el visitante, para tocar y recorrer. Nada se guarda ni se envía. */
export function DemoApp({ code }: { code: string }) {
  const app = decodeApp(code);
  const [screen, setScreen] = useState<Screen>("home");
  if (!app) return null;

  const { type, features, color } = app;
  const name = app.name || builder.namePlaceholder;
  const brand = { backgroundColor: color.hex };
  const title = builder.features.find((f) => f.id === screen)?.name;
  const props = { brand, rows: type.rows as readonly Row[], notice: type.notice };

  return (
    <div className="flex h-full flex-col bg-fondo">
      <header className="shrink-0 px-5 pt-10 pb-5 text-blanco" style={brand}>
        {screen === "home" ? (
          <h1 className="text-4xl leading-tight font-extrabold tracking-tighter">{name}</h1>
        ) : (
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setScreen("home")}
              aria-label={copy.back}
              className="-ml-2 grid size-11 cursor-pointer place-items-center rounded-xl outline-blanco!"
            >
              <svg
                viewBox="0 0 24 24"
                className="size-7"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m15 5-7 7 7 7" />
              </svg>
            </button>
            <h1 className="text-2xl font-extrabold tracking-tight">{title}</h1>
          </div>
        )}
      </header>

      <main className="grow overflow-y-auto p-4" key={screen}>
        {screen === "home" && (
          <Home {...props} features={features} onOpen={(feature) => setScreen(feature)} />
        )}
        {screen === "notices" && <Notices {...props} />}
        {screen === "calendar" && <Calendar {...props} />}
        {screen === "map" && <MapView name={name} color={color.hex} />}
        {screen === "photos" && <Photos color={color.hex} />}
        {screen === "payments" && <Payments {...props} />}
        {screen === "chat" && <Chat {...props} />}
      </main>

      <footer className="flex shrink-0 items-center justify-between gap-3 bg-tinta px-4 py-2 text-sm text-blanco">
        <span>{copy.madeBy}</span>
        <Link
          href="/#arma-tu-app"
          prefetch={false}
          className="inline-flex min-h-11 items-center font-extrabold underline underline-offset-4 outline-blanco!"
        >
          {copy.makeYours}
        </Link>
      </footer>
    </div>
  );
}

type ScreenProps = { brand: { backgroundColor: string }; rows: readonly Row[]; notice: string };

function Home({
  brand,
  rows,
  notice,
  features,
  onOpen,
}: ScreenProps & { features: FeatureId[]; onOpen: (feature: FeatureId) => void }) {
  return (
    <div className="space-y-4">
      {features.includes("notices") && (
        <button
          type="button"
          onClick={() => onOpen("notices")}
          className={`${card} flex w-full cursor-pointer items-center gap-3 text-left`}
        >
          <span className="size-2.5 shrink-0 rounded-full" style={brand} />
          {notice}
        </button>
      )}
      <ul className={`${card} py-1`}>
        {rows.map(([item, detail]) => (
          <Line key={item} item={item} detail={detail} />
        ))}
      </ul>
      <ul className="grid grid-cols-2 gap-3">
        {builder.features
          .filter((f) => features.includes(f.id))
          .map((feature) => (
            <li key={feature.id}>
              <button
                type="button"
                onClick={() => onOpen(feature.id)}
                className="flex h-24 w-full cursor-pointer items-end rounded-2xl p-4 text-left text-lg font-extrabold text-blanco"
                style={brand}
              >
                {feature.name}
              </button>
            </li>
          ))}
      </ul>
    </div>
  );
}

function Line({ item, detail }: { item: string; detail: string }) {
  return (
    <li className="flex justify-between gap-3 border-b border-tinta/15 py-3.5 last:border-0">
      <span className="font-extrabold">{item}</span>
      <span>{detail}</span>
    </li>
  );
}

function Notices({ brand, notice }: ScreenProps) {
  return (
    <ul className="space-y-3">
      {[notice, ...copy.notices].map((text, index) => (
        <li key={text} className={`${card} flex items-center gap-3`}>
          <span
            className="size-2.5 shrink-0 rounded-full bg-tinta/20"
            style={index === 0 ? brand : undefined}
          />
          {text}
        </li>
      ))}
    </ul>
  );
}

function Pick({
  options,
  value,
  onPick,
  brand,
  legend,
}: {
  options: readonly string[];
  value: string | null;
  onPick: (option: string) => void;
  brand: ScreenProps["brand"];
  legend: string;
}) {
  return (
    <fieldset>
      <legend className="mb-3 text-lg font-extrabold">{legend}</legend>
      <div className="grid grid-cols-3 gap-2">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={value === option}
            onClick={() => onPick(option)}
            className={`min-h-13 cursor-pointer rounded-xl font-extrabold ${value === option ? "text-blanco" : "bg-blanco"}`}
            style={value === option ? brand : undefined}
          >
            {option}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

function Confirmation({ children, again }: { children: ReactNode; again: () => void }) {
  return (
    <div role="status" className={`${card} p-6 text-center`}>
      <p className="text-xl leading-snug font-extrabold tracking-tight">{children}</p>
      <button
        type="button"
        onClick={again}
        className="mt-3 min-h-11 cursor-pointer underline underline-offset-4"
      >
        {copy.again}
      </button>
    </div>
  );
}

function Calendar({ brand }: ScreenProps) {
  const [day, setDay] = useState<string | null>(null);
  const [hour, setHour] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <Confirmation again={() => setDone(false)}>
        {copy.calendar.done} {day}, {hour}
      </Confirmation>
    );
  }
  return (
    <div className="space-y-7">
      <Pick
        legend={copy.calendar.day}
        options={copy.calendar.days}
        value={day}
        onPick={setDay}
        brand={brand}
      />
      <Pick
        legend={copy.calendar.hour}
        options={copy.calendar.hours}
        value={hour}
        onPick={setHour}
        brand={brand}
      />
      <button
        type="button"
        disabled={!day || !hour}
        onClick={() => setDone(true)}
        className={action}
        style={brand}
      >
        {copy.calendar.cta}
      </button>
    </div>
  );
}

function MapView({ name, color }: { name: string; color: string }) {
  return (
    <div className="overflow-hidden rounded-2xl bg-blanco">
      <svg viewBox="0 0 340 340" className="w-full bg-cielo" aria-hidden="true">
        <g fill="none" stroke="#FFFFFF" strokeLinecap="round">
          <path strokeWidth="20" d="M-10 215c110-18 220 6 360-14M170-10c-8 120 16 230 4 360" />
          <path
            strokeWidth="11"
            d="M-10 90c90 8 220-14 360 0M60-10c10 120-12 240 0 360M280-10c-8 120 12 240 2 360M-10 300c110-10 230 10 360-4"
          />
        </g>
        <path
          d="M60 298c-4-30-3-56-1-86 40-6 76-8 114-7 1-40-2-78-2-114 38-3 70-5 106-4"
          fill="none"
          stroke={color}
          strokeWidth="7"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <circle cx="60" cy="298" r="9" fill="#FFFFFF" stroke={color} strokeWidth="6" />
        <circle cx="277" cy="87" r="15" fill={color} stroke="#FFFFFF" strokeWidth="6" />
      </svg>
      <div className="p-4">
        <p className="text-lg font-extrabold">{name}</p>
        <p>{copy.map.detail}</p>
      </div>
    </div>
  );
}

function Photos({ color }: { color: string }) {
  return (
    <div>
      <div className="grid grid-cols-2 gap-3" aria-hidden="true">
        {["#DCE7FF", "#B9D0FB", "#FFFFFF", "#DCE7FF", "#FFFFFF", "#B9D0FB"].map((tone, index) => (
          <svg
            key={index}
            viewBox="0 0 160 150"
            className="w-full rounded-2xl"
            style={{ background: tone }}
          >
            <circle
              cx={40 + ((index * 37) % 90)}
              cy="42"
              r="15"
              fill={tone === "#FFFFFF" ? "#DCE7FF" : "#FFFFFF"}
            />
            <path
              d={
                index % 2
                  ? "M0 150 58 78l34 36 28-26 40 62Z"
                  : "M0 150v-38l46-40 40 46 28-20 46 40v12Z"
              }
              fill={color}
            />
          </svg>
        ))}
      </div>
      <p className="mt-4 text-center">{copy.photos}</p>
    </div>
  );
}

function Payments({ brand, rows }: ScreenProps) {
  const [method, setMethod] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  if (done) return <Confirmation again={() => setDone(false)}>{copy.payments.done}</Confirmation>;
  return (
    <div className="space-y-6">
      <ul className={`${card} py-1`}>
        {rows.map(([item, detail]) => (
          <Line key={item} item={item} detail={detail} />
        ))}
      </ul>
      <Pick
        legend={copy.payments.method}
        options={copy.payments.methods}
        value={method}
        onPick={setMethod}
        brand={brand}
      />
      <button
        type="button"
        disabled={!method}
        onClick={() => setDone(true)}
        className={action}
        style={brand}
      >
        {copy.payments.cta}
      </button>
    </div>
  );
}

function Chat({ brand }: ScreenProps) {
  const [messages, setMessages] = useState([{ mine: false, text: copy.chat.hello as string }]);

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const text = String(new FormData(form).get("message")).trim();
    if (!text) return;
    setMessages((now) => [...now, { mine: true, text }, { mine: false, text: copy.chat.reply }]);
    form.reset();
  }

  return (
    <div className="flex min-h-full flex-col justify-between gap-4">
      <ul className="flex flex-col gap-2.5" aria-live="polite">
        {messages.map((message, index) => (
          <li
            key={index}
            className={`max-w-[80%] rounded-2xl px-4 py-3 leading-snug break-words ${message.mine ? "self-end text-blanco" : "self-start bg-blanco"}`}
            style={message.mine ? brand : undefined}
          >
            {message.text}
          </li>
        ))}
      </ul>
      <form onSubmit={send} className="flex gap-2">
        <input
          name="message"
          aria-label={copy.chat.placeholder}
          placeholder={copy.chat.placeholder}
          autoComplete="off"
          maxLength={200}
          className="h-13 min-w-0 grow rounded-xl bg-blanco px-4 placeholder:text-tinta/65"
        />
        <button
          type="submit"
          className="min-h-13 cursor-pointer rounded-xl px-4 font-extrabold text-blanco"
          style={brand}
        >
          {copy.chat.send}
        </button>
      </form>
    </div>
  );
}
