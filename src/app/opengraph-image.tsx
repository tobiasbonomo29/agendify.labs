import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { Jersey } from "@/components/jersey";
import { LogoMark } from "@/components/logo";
import { site } from "@/content/site";

export const alt = site.seo.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const manrope = await readFile(join(process.cwd(), "src/assets/Manrope-ExtraBold.ttf"));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#0B66D8",
          color: "#FFFFFF",
          fontFamily: "Manrope",
          fontWeight: 800,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            height: 140,
            padding: "0 72px",
            background: "#FFFFFF",
            color: "#101B3D",
            fontSize: 42,
          }}
        >
          <LogoMark size={80} />
          <span style={{ marginLeft: 22 }}>{site.logo.base}</span>
          <span style={{ marginLeft: 11, color: "#0B66D8" }}>{site.logo.accent}</span>
        </div>
        <div style={{ display: "flex", flex: 1, justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              width: 660,
              marginLeft: 72,
              alignItems: "center",
              fontSize: 128,
              lineHeight: 1,
              letterSpacing: -5,
            }}
          >
            {`${site.hero.titleIdea} ${site.hero.titleApp}`}
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", marginRight: 40 }}>
            <Jersey size={430} />
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Manrope", data: manrope, weight: 800, style: "normal" }] },
  );
}
