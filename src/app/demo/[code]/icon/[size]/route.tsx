import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { decodeApp } from "@/lib/app-config";

const SIZES = [180, 192, 512];

/** Ícono de la demo: la inicial de la app sobre su color. */
export async function GET(
  _: Request,
  { params }: { params: Promise<{ code: string; size: string }> },
) {
  const { code, size } = await params;
  const app = decodeApp(code);
  const pixels = SIZES.find((option) => String(option) === size);
  if (!app || !pixels) return new Response(null, { status: 404 });

  const manrope = await readFile(join(process.cwd(), "src/assets/Manrope-ExtraBold.ttf"));
  const initial = Array.from(app.name || site.builder.namePlaceholder)[0]?.toLocaleUpperCase("es");

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: app.color.hex,
        color: "#FFFFFF",
        fontFamily: "Manrope",
        fontSize: pixels * 0.6,
      }}
    >
      {initial}
    </div>,
    {
      width: pixels,
      height: pixels,
      fonts: [{ name: "Manrope", data: manrope, weight: 800, style: "normal" }],
      headers: { "Cache-Control": "public, max-age=31536000, immutable" },
    },
  );
}
