import type { Metadata } from "next";
import { Logo } from "@/components/logo";
import { site } from "@/content/site";
import { whatsappNumber } from "@/lib/env";
import { buildWhatsappUrl } from "@/lib/whatsapp";

const { privacy } = site;

export const metadata: Metadata = {
  title: `${privacy.title} | ${site.name}`,
  description: privacy.sections[0].text,
  alternates: { canonical: "/privacidad" },
};

export default function PrivacyPage() {
  return (
    <div className="container-page py-5">
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- navegación simple, sin JS */}
      <a href="/" className="inline-block rounded-xl">
        <Logo />
      </a>
      <main className="max-w-2xl py-14 sm:py-20">
        <h1 className="text-[2.5rem] leading-[1.05] font-extrabold tracking-tighter sm:text-6xl">
          {privacy.title}
        </h1>
        {privacy.sections.map((section) => (
          <section key={section.title} className="mt-10">
            <h2 className="text-2xl font-extrabold tracking-tight">{section.title}</h2>
            <p className="mt-2 text-lg leading-relaxed">{section.text}</p>
          </section>
        ))}
        <a
          href={buildWhatsappUrl(whatsappNumber, privacy.message)}
          className="button mt-10 bg-tinta text-blanco hover:bg-azul"
        >
          {privacy.cta}
        </a>
        <p className="mt-6 text-lg">
          <a href={`mailto:${site.contact.email}`} className="underline underline-offset-4">
            {site.contact.email}
          </a>
        </p>
      </main>
    </div>
  );
}
