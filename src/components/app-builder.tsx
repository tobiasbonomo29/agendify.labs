"use client";

import { useState, type ReactNode } from "react";
import { LeadPanel } from "@/components/lead-panel";
import { Phone } from "@/components/phone";
import { site } from "@/content/site";
import {
  MAX_NAME_LENGTH,
  type AppColor,
  type AppConfig,
  type AppType,
  type FeatureId,
} from "@/lib/app-config";

const { builder } = site;

const legend = "mb-3 text-xl font-extrabold tracking-tight";
const chip =
  "flex min-h-12 cursor-pointer items-center rounded-xl bg-blanco px-4 transition-colors hover:bg-fondo peer-checked:bg-tinta peer-checked:font-extrabold peer-checked:text-blanco peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-azul";

export function AppBuilder({ whatsappNumber }: { whatsappNumber: string }) {
  const [name, setName] = useState("");
  const [type, setType] = useState<AppType>(builder.types[0]);
  const [features, setFeatures] = useState<FeatureId[]>(["notices", "calendar"]);
  const [color, setColor] = useState<AppColor>(builder.colors[0]);
  const app: AppConfig = { name: name.trim(), type, features, color };

  const toggle = (id: FeatureId) =>
    setFeatures((now) => (now.includes(id) ? now.filter((f) => f !== id) : [...now, id]));

  return (
    <>
      <div className="mt-8 grid gap-x-16 lg:mt-12 lg:grid-cols-[1fr_auto] lg:items-start">
        {/* En pantallas chicas el celular se achica y queda a la vista mientras se elige. */}
        <div className="z-[5] flex h-[316px] justify-center bg-cielo py-4 tall:sticky tall:top-18 lg:order-2 lg:h-auto lg:w-[340px] lg:py-0 lg:tall:top-24">
          <div className="h-[284px] w-[131px] lg:h-auto lg:w-auto">
            <div className="origin-top-left scale-50 lg:scale-100">
              <Preview {...app} />
            </div>
          </div>
        </div>

        <div className="mt-6 space-y-9 lg:mt-0">
          <div>
            <label htmlFor="app-name" className={`block ${legend}`}>
              {builder.nameLabel}
            </label>
            <input
              id="app-name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              maxLength={MAX_NAME_LENGTH}
              autoComplete="off"
              placeholder={builder.namePlaceholder}
              className="h-14 w-full max-w-md rounded-xl bg-blanco px-4 text-lg max-lg:scroll-mt-84 placeholder:text-tinta/65"
            />
          </div>

          <Choices label={builder.typeLabel}>
            {builder.types.map((option) => (
              <label key={option.name} className="relative">
                <input
                  type="radio"
                  name="app-type"
                  className="peer sr-only max-lg:scroll-mt-84"
                  checked={type.name === option.name}
                  onChange={() => setType(option)}
                />
                <span className={chip}>{option.name}</span>
              </label>
            ))}
          </Choices>

          <Choices label={builder.featuresLabel}>
            {builder.features.map((option) => (
              <label key={option.id} className="relative">
                <input
                  type="checkbox"
                  className="peer sr-only max-lg:scroll-mt-84"
                  checked={features.includes(option.id)}
                  onChange={() => toggle(option.id)}
                />
                <span className={chip}>{option.name}</span>
              </label>
            ))}
          </Choices>

          <Choices label={builder.colorLabel}>
            {builder.colors.map((option) => (
              <label key={option.name} className="relative cursor-pointer">
                <input
                  type="radio"
                  name="app-color"
                  className="peer sr-only max-lg:scroll-mt-84"
                  checked={color.name === option.name}
                  onChange={() => setColor(option)}
                />
                <span
                  className="block size-11 rounded-xl border-4 border-cielo peer-checked:ring-3 peer-checked:ring-tinta peer-focus-visible:outline-3 peer-focus-visible:outline-offset-5 peer-focus-visible:outline-azul"
                  style={{ backgroundColor: option.hex }}
                />
                <span className="sr-only">{option.name}</span>
              </label>
            ))}
          </Choices>

          <a
            href="#llevatela"
            className="button min-h-16 bg-rojo text-lg text-blanco hover:bg-tinta max-sm:w-full"
          >
            {builder.cta}
          </a>
        </div>
      </div>

      <LeadPanel app={app} whatsappNumber={whatsappNumber} />
    </>
  );
}

function Choices({ label, children }: { label: string; children: ReactNode }) {
  return (
    <fieldset>
      <legend className={legend}>{label}</legend>
      <div className="flex flex-wrap gap-2.5">{children}</div>
    </fieldset>
  );
}

function Preview({ name, type, features, color }: AppConfig) {
  const has = (id: FeatureId) => features.includes(id);
  const background = { backgroundColor: color.hex };

  return (
    <Phone>
      <div className="flex h-full flex-col text-sm">
        <div
          className="flex h-28 shrink-0 items-end px-5 pb-4 text-blanco transition-colors"
          style={background}
        >
          <p className="truncate text-2xl leading-tight font-extrabold tracking-tight">
            {name || builder.namePlaceholder}
          </p>
        </div>

        <div className="flex flex-1 flex-col gap-2.5 p-3">
          {has("notices") && (
            <p className="pop flex items-center gap-2.5 rounded-xl bg-fondo px-3 py-2.5 text-[0.8125rem]">
              <span className="size-2 shrink-0 rounded-full" style={background} />
              {type.notice}
            </p>
          )}

          <div className="px-2">
            {type.rows.map(([item, detail]) => (
              <p
                key={item}
                className="flex justify-between gap-2 border-b border-tinta/15 py-2.5 last:border-0"
              >
                <span className="font-extrabold">{item}</span>
                <span className="whitespace-nowrap">{detail}</span>
              </p>
            ))}
          </div>

          {has("calendar") && (
            <div className="pop grid grid-cols-5 gap-1.5 text-center">
              {builder.preview.days.map((day, index) => (
                <p
                  key={index}
                  className={`rounded-lg py-1 leading-tight ${index === 2 ? "text-blanco" : "bg-fondo"}`}
                  style={index === 2 ? background : undefined}
                >
                  {day}
                  <span className="block font-extrabold">{index + 10}</span>
                </p>
              ))}
            </div>
          )}

          {has("map") && (
            <svg viewBox="0 0 222 68" className="pop w-full rounded-xl bg-cielo">
              <path
                d="M-5 20c80-12 150 8 235-4M-5 54c70 6 160-8 235 0M58-5c-8 30 6 50 0 80M160-5c8 30-4 50 4 80"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="8"
              />
              <path
                d="M58 16c-2 14 2 26 1 40 34 2 68-3 102-3"
                fill="none"
                stroke={color.hex}
                strokeWidth="4"
              />
              <circle cx="161" cy="53" r="7" fill={color.hex} stroke="#FFFFFF" strokeWidth="3" />
            </svg>
          )}

          {has("photos") && (
            <div className="pop grid grid-cols-3 gap-1.5">
              {["#DCE7FF", "#B9D0FB", "#EEF2FA"].map((tone, index) => (
                <svg
                  key={tone}
                  viewBox="0 0 70 50"
                  className="w-full rounded-lg"
                  style={{ background: tone }}
                >
                  <circle cx={20 + index * 14} cy="15" r="6" fill="#FFFFFF" />
                  <path
                    d={
                      index === 1
                        ? "M0 50 26 26l14 12 12-9 18 21Z"
                        : "M0 50V40l20-16 18 18 12-8 20 16Z"
                    }
                    fill={color.hex}
                  />
                </svg>
              ))}
            </div>
          )}

          <div className="mt-auto flex gap-2 pb-2">
            {has("payments") && (
              <p
                className="pop flex h-11 flex-1 items-center justify-center rounded-xl font-extrabold text-blanco"
                style={background}
              >
                {builder.preview.pay}
              </p>
            )}
            {has("chat") && (
              <span className="pop ml-auto grid h-11 w-12 place-items-center rounded-xl bg-tinta">
                <svg viewBox="0 0 24 24" className="size-6" fill="#FFFFFF">
                  <path d="M6 4h12a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3h-6l-5 4v-4H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3Z" />
                </svg>
              </span>
            )}
          </div>
        </div>
      </div>
    </Phone>
  );
}
