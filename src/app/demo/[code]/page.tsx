import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { DemoApp } from "@/components/demo-app";
import { site } from "@/content/site";
import { decodeApp } from "@/lib/app-config";

type Props = PageProps<"/demo/[code]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { code } = await params;
  const app = decodeApp(code);
  if (!app) return {};
  const title = app.name || site.builder.namePlaceholder;
  const description = site.demoApp.description;
  const base = `/demo/${code}`;

  return {
    title,
    description,
    applicationName: title,
    alternates: { canonical: base },
    robots: { index: false },
    manifest: `${base}/manifest.webmanifest`,
    icons: { icon: `${base}/icon/192`, apple: `${base}/icon/180` },
    appleWebApp: { capable: true, title, statusBarStyle: "black-translucent" },
    openGraph: {
      title,
      description,
      url: base,
      siteName: site.name,
      images: [{ url: `${base}/icon/512`, width: 512, height: 512, alt: title }],
    },
    twitter: { card: "summary", title, description, images: [`${base}/icon/512`] },
  };
}

export async function generateViewport({ params }: Props): Promise<Viewport> {
  const app = decodeApp((await params).code);
  return { themeColor: app?.color.hex, viewportFit: "cover" };
}

export default async function DemoPage({ params }: Props) {
  const { code } = await params;
  if (!decodeApp(code)) notFound();

  return (
    <div className="grid h-dvh place-items-center bg-cielo md:p-6">
      <div className="size-full overflow-hidden md:h-[min(820px,100%)] md:w-[400px] md:rounded-[2.75rem] md:border-8 md:border-negro">
        <DemoApp code={code} />
      </div>
    </div>
  );
}
