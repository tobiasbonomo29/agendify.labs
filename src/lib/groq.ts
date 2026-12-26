const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
const MODEL = "openai/gpt-oss-120b";

/**
 * Freno básico por visitante. Vive en la memoria de cada instancia, así que
 * modera el uso pero no reemplaza una regla en el firewall de Vercel.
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

type Task<T> = {
  name: string;
  prompt: string;
  schema: object;
  /** Arma el mensaje a partir del cuerpo del pedido, o null si no es válido. */
  readInput: (body: unknown) => string | null;
  /** Revisa la respuesta de la IA, o null si no sirve. */
  parse: (data: unknown) => T | null;
};

/** Atiende un pedido del armador: valida, limita, consulta a Groq y revisa la respuesta. */
export async function handleTask<T>(request: Request, task: Task<T>): Promise<Response> {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) return fail("not_configured", 503);
  if (request.headers.get("sec-fetch-site") !== "same-origin") return fail("forbidden", 403);

  const input = task.readInput(await request.json().catch(() => null));
  if (!input) return fail("invalid_input", 400);

  const visitor = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (isLimited(`${task.name}:${visitor}`)) return fail("too_many_requests", 429);

  try {
    const response = await fetch(GROQ_URL, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      signal: AbortSignal.timeout(15_000),
      body: JSON.stringify({
        model: MODEL,
        messages: [
          { role: "system", content: task.prompt },
          { role: "user", content: input },
        ],
        reasoning_effort: "low",
        // Groq reserva este máximo del cupo por minuto: conviene que sea ajustado.
        max_completion_tokens: 700,
        response_format: {
          type: "json_schema",
          json_schema: { name: task.name, strict: true, schema: task.schema },
        },
      }),
    });

    if (!response.ok) {
      console.error("Groq respondió", response.status, (await response.text()).slice(0, 300));
      return fail("unavailable", response.status === 429 ? 429 : 502);
    }

    const completion = (await response.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const result = task.parse(JSON.parse(completion.choices?.[0]?.message?.content ?? "null"));
    return result ? Response.json(result) : fail("unavailable", 502);
  } catch (error) {
    console.error("No se pudo consultar a Groq", error);
    return fail("unavailable", 502);
  }
}
