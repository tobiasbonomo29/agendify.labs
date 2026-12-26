function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) return new URL(configured).origin;

  // Vercel completa esta variable sola: sirve hasta conectar el dominio propio.
  const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return vercelDomain ? `https://${vercelDomain}` : "http://localhost:3000";
}

/**
 * Sin un número válido la página no cumple su único objetivo, así que en Vercel
 * el build falla en lugar de publicar un botón roto.
 */
function getWhatsappNumber(): string {
  const number = (process.env.NEXT_PUBLIC_WHATSAPP ?? "").replace(/\D/g, "");

  if (!/^[1-9]\d{9,14}$/.test(number)) {
    const problem =
      "NEXT_PUBLIC_WHATSAPP falta o no es válida. Usá el formato internacional, por ejemplo 54911 y los 8 dígitos.";
    if (process.env.VERCEL) throw new Error(problem);
    console.warn(problem);
  }

  return number;
}

export const siteUrl = getSiteUrl();
export const whatsappNumber = getWhatsappNumber();
