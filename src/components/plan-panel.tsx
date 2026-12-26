"use client";

import { track } from "@vercel/analytics";
import { useState } from "react";
import { WhatsappIcon } from "@/components/whatsapp-icon";
import { WhatsappLink } from "@/components/whatsapp-link";
import { site } from "@/content/site";
import type { AppPlan } from "@/lib/plan";

const { plan: copy } = site.builder;

type Props = {
  /** Lo que se le manda a la IA. */
  sketch: { idea?: string; name: string; type: string; features: string[] };
  plan: AppPlan | null;
  onPlan: (plan: AppPlan) => void;
  whatsappHref: string;
};

export function PlanPanel({ sketch, plan, onPlan, whatsappHref }: Props) {
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");

  async function request() {
    if (status === "loading") return;
    setStatus("loading");

    let next: "idle" | "error" = "error";
    try {
      const response = await fetch("/api/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(sketch),
      });
      if (response.ok) {
        onPlan((await response.json()) as AppPlan);
        next = "idle";
      }
    } catch {
      // Sin conexión: se muestra el mismo aviso que cuando la IA no responde.
    }
    setStatus(next);
    track("ai_plan", { result: next === "idle" ? "done" : "error" });
  }

  return (
    <div className="mt-14 rounded-2xl bg-blanco p-6 sm:p-10">
      <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <h3 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{copy.title}</h3>
          <p className="mt-2 max-w-xl text-lg leading-relaxed">{copy.lead}</p>
        </div>
        <button
          type="button"
          onClick={request}
          aria-disabled={status === "loading"}
          className="button cursor-pointer bg-azul text-blanco hover:bg-tinta aria-disabled:cursor-wait aria-disabled:bg-tinta"
        >
          {status === "loading" ? copy.loading : plan ? copy.again : copy.cta}
        </button>
      </div>

      <div aria-live="polite">
        {status === "error" && <p className="mt-6 font-extrabold">{copy.error}</p>}
        {plan && (
          <div className="mt-9 grid gap-9 md:grid-cols-3 md:gap-8">
            <PlanList title={copy.first} items={plan.first} />
            <PlanList title={copy.later} items={plan.later} />
            <PlanList title={copy.questions} items={plan.questions} />
          </div>
        )}
      </div>

      {plan && (
        <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
          <WhatsappLink
            href={whatsappHref}
            origin="plan"
            className="button gap-3 bg-rojo text-blanco hover:bg-tinta max-sm:w-full max-sm:px-3"
          >
            <WhatsappIcon className="size-6 shrink-0" />
            {copy.send}
          </WhatsappLink>
          <p className="text-sm">{copy.note}</p>
        </div>
      )}
    </div>
  );
}

function PlanList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="border-b-2 border-tinta pb-3 text-lg font-extrabold tracking-tight">{title}</h4>
      <ul>
        {items.map((item) => (
          <li key={item} className="border-b border-tinta/15 py-3 leading-snug">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
