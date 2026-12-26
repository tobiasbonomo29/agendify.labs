import { site } from "@/content/site";
import { decodeApp } from "@/lib/app-config";

/** Permite agregar la demo a la pantalla de inicio con su propio nombre e ícono. */
export async function GET(_: Request, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const app = decodeApp(code);
  if (!app) return new Response(null, { status: 404 });
  const base = `/demo/${code}`;
  const name = app.name || site.builder.namePlaceholder;

  return Response.json(
    {
      id: base,
      name,
      short_name: name,
      start_url: base,
      scope: base,
      display: "standalone",
      lang: "es-AR",
      theme_color: app.color.hex,
      background_color: app.color.hex,
      icons: [192, 512].map((size) => ({
        src: `${base}/icon/${size}`,
        sizes: `${size}x${size}`,
        type: "image/png",
        purpose: "any",
      })),
    },
    { headers: { "Content-Type": "application/manifest+json" } },
  );
}
