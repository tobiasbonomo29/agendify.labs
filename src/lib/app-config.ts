import { site } from "@/content/site";

const { types, features, colors } = site.builder;

export type AppType = (typeof types)[number];
export type AppColor = (typeof colors)[number];
export type FeatureId = (typeof features)[number]["id"];

/** Todo lo que define una app del armador. */
export type AppConfig = { name: string; type: AppType; features: FeatureId[]; color: AppColor };

export const MAX_NAME_LENGTH = 18;

/**
 * La demo no se guarda en ningún lado: el link contiene la app completa.
 * Formato: tipo.color.funciones.nombre, en base64url.
 */
export function encodeApp({ name, type, features: chosen, color }: AppConfig): string {
  const bytes = new TextEncoder().encode([type.id, color.id, chosen.join(","), name].join("."));
  return btoa(String.fromCharCode(...bytes))
    .replaceAll("+", "-")
    .replaceAll("/", "_")
    .replaceAll("=", "");
}

/** Solo acepta opciones que existen en el armador. Devuelve null si el link está mal. */
export function decodeApp(code: string): AppConfig | null {
  if (!/^[\w-]{4,240}$/.test(code)) return null;
  try {
    const binary = atob(code.replaceAll("-", "+").replaceAll("_", "/"));
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    const parts = new TextDecoder("utf-8", { fatal: true }).decode(bytes).split(".");
    const [typeId, colorId, featureIds = "", ...name] = parts;

    const type = types.find((t) => t.id === typeId);
    const color = colors.find((c) => c.id === colorId);
    if (!type || !color) return null;

    const chosen = featureIds.split(",");
    return {
      type,
      color,
      features: features.filter((f) => chosen.includes(f.id)).map((f) => f.id),
      name: name.join(".").replace(/\s+/g, " ").trim().slice(0, MAX_NAME_LENGTH),
    };
  } catch {
    return null;
  }
}

export function featureNames(chosen: FeatureId[]): string {
  return features
    .filter((f) => chosen.includes(f.id))
    .map((f) => f.name)
    .join(", ");
}
