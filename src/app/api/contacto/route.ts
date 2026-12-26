import { decodeApp, featureNames } from "@/lib/app-config";
import { siteUrl } from "@/lib/env";
import { readLead } from "@/lib/lead";

export const maxDuration = 20;

/**
 * Freno básico por visitante. Vive en la memoria de cada instancia, así que
 * modera el abuso pero no reemplaza una regla en el firewall de Vercel.
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const visits = new Map<string, number[]>();

function isLimited(visitor: string): boolean {
  const now = Date.now();
  for (const [key, times] of visits) {
    if (times.every((time) => now - time >= WINDOW_MS)) visits.delete(key);
  }
  const recent = (visits.get(visitor) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) return true;
  visits.set(visitor, [...recent, now]);
  return false;
}

const fail = (error: string, status: number) => Response.json({ error }, { status });

/** Guarda el contacto en la planilla. Nunca escribe datos personales en los registros. */
async function saveToSheet(row: Record<string, string>): Promise<boolean> {
  const url = process.env.LEADS_WEBHOOK_URL;
  const secret = process.env.LEADS_SECRET;
  if (!url || !secret) {
    console.error("Contacto sin guardar: faltan LEADS_WEBHOOK_URL o LEADS_SECRET");
    return false;
  }
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret, ...row }),
      signal: AbortSignal.timeout(15_000),
    });
    // Apps Script responde 200 aun cuando falla: lo que vale es el "ok" del cuerpo.
    const result = (await response.json()) as { ok?: boolean };
    if (!result.ok) console.error("La planilla rechazó el contacto", response.status);
    return result.ok === true;
  } catch (error) {
    console.error("No se pudo guardar el contacto", error instanceof Error ? error.name : "");
    return false;
  }
}

export async function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") !== "same-origin") return fail("forbidden", 403);

  const body: unknown = await request.json().catch(() => null);
  if (typeof body !== "object" || body === null) return fail("invalid", 400);
  const raw = body as Record<string, unknown>;

  // Campo trampa: las personas no lo ven, los bots lo completan.
  if (raw.website) return Response.json({ saved: true });

  const lead = readLead(raw);
  const app = typeof raw.code === "string" ? decodeApp(raw.code) : null;
  if (!lead || !app) return fail("invalid", 400);

  const visitor = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (isLimited(visitor)) return fail("too_many_requests", 429);

  const saved = await saveToSheet({
    nombre: lead.name,
    whatsapp: `https://wa.me/${lead.phone}`,
    etapa: lead.stage,
    cuando: lead.timing,
    app: app.name,
    tipo: app.type.name,
    funciones: featureNames(app.features),
    color: app.color.name,
    demo: `${siteUrl}/demo/${raw.code}`,
  });
  return Response.json({ saved });
}
