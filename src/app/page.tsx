import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import apatapo from "@/assets/apps/apatapo.webp";
import psicologa from "@/assets/apps/psicologa.webp";
import radio from "@/assets/apps/radio.webp";
import { AppBuilder } from "@/components/app-builder";
import { Logo } from "@/components/logo";
import {
  ChatScreen,
  DraftScreen,
  MapScreen,
  PaymentScreen,
  RatingScreen,
  StoreScreen,
} from "@/components/screens";
import { WhatsappIcon } from "@/components/whatsapp-icon";
import { WhatsappLink } from "@/components/whatsapp-link";
import { site } from "@/content/site";
import { whatsappNumber } from "@/lib/env";
import { buildWhatsappUrl } from "@/lib/whatsapp";

const sectionTitle =
  "text-[2.5rem] leading-[1.05] font-extrabold tracking-tighter text-balance sm:text-6xl";

function Header() {
  return (
    <header className="sticky top-0 z-10 bg-blanco">
      <div className="container-page flex h-18 items-center justify-between gap-2">
        <Logo />
        <a
          href="#contacto"
          className="inline-flex min-h-11 items-center rounded-xl bg-tinta px-3.5 text-sm font-extrabold whitespace-nowrap text-blanco transition-colors hover:bg-azul sm:px-5 sm:text-base"
        >
          {site.header.cta}
        </a>
      </div>
    </header>
  );
}

function Hero() {
  const { title, lead, primaryCta, secondaryCta } = site.hero;

  return (
    <section className="overflow-clip bg-azul text-blanco">
      <div className="container-page pt-12 sm:pt-16">
        <h1 className="text-[clamp(3.25rem,11vw,8.25rem)] leading-[0.95] font-extrabold tracking-tighter">
          {title}
        </h1>
        <div className="mt-7 grid gap-8 sm:mt-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <p className="max-w-2xl text-lg leading-relaxed sm:text-xl sm:leading-relaxed">{lead}</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href="#arma-tu-app" className="button bg-blanco text-tinta hover:bg-cielo">
              {primaryCta}
            </a>
            <a
              href="#como-trabajamos"
              className="button border-2 border-blanco hover:bg-blanco hover:text-tinta"
            >
              {secondaryCta}
            </a>
          </div>
        </div>
      </div>
      <Showcase />
    </section>
  );
}

function Showcase() {
  const { title, label, captions } = site.showcase;
  const screens = [
    { caption: captions.map, screen: <MapScreen /> },
    { caption: captions.payment, screen: <PaymentScreen /> },
    { caption: captions.chat, screen: <ChatScreen /> },
    { caption: captions.rating, screen: <RatingScreen /> },
  ];

  return (
    <div className="mt-14 sm:mt-16">
      <div className="container-page">
        <p className="flex flex-wrap items-baseline justify-between gap-x-6 border-t-2 border-blanco pt-4">
          <span className="text-xl font-extrabold tracking-tight">{title}</span>
          <span className="font-mono text-sm font-medium">{label}</span>
        </p>
      </div>
      <ul
        tabIndex={0}
        aria-label={label}
        className="strip mt-7 flex h-[460px] gap-6 overflow-x-auto overflow-y-hidden"
      >
        {screens.map(({ caption, screen }) => (
          <li key={caption} className="shrink-0 snap-start">
            <p className="mb-3">{caption}</p>
            {screen}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Builder() {
  const { title, lead } = site.builder;

  return (
    <section
      id="arma-tu-app"
      aria-labelledby="arma-tu-app-titulo"
      className="scroll-mt-0 bg-cielo py-20 sm:py-28"
    >
      <div className="container-page">
        <h2 id="arma-tu-app-titulo" className={sectionTitle}>
          {title}
        </h2>
        <p className="mt-4 text-lg sm:text-xl">{lead}</p>
        <AppBuilder whatsappNumber={whatsappNumber} />
      </div>
    </section>
  );
}

/** Cada app se muestra sobre su propio color de marca. */
const workPictures: Record<
  (typeof site.works.items)[number]["id"],
  { image: StaticImageData; tile: string; picture: string }
> = {
  psicologa: { image: psicologa, tile: "bg-[#2c7a5b] items-end", picture: "w-[78%] rounded-t-3xl" },
  apatapo: { image: apatapo, tile: "bg-[#c6f432] items-end", picture: "w-[78%] rounded-t-3xl" },
  radio: { image: radio, tile: "bg-[#0a8fd6] items-center", picture: "w-[62%] rounded-[22%]" },
};

function Works() {
  const { title, items } = site.works;

  return (
    <section aria-labelledby="trabajos" className="container-page pt-20 sm:pt-32">
      <h2 id="trabajos" className={sectionTitle}>
        {title}
      </h2>
      <ul className="mt-10 grid gap-12 sm:mt-16 md:grid-cols-3 md:gap-6">
        {items.map((item) => {
          const { image, tile, picture } = workPictures[item.id];

          return (
            <li key={item.id}>
              <div
                className={`flex h-[380px] justify-center overflow-hidden rounded-2xl pt-10 ${tile} ${item.id === "radio" ? "pb-10" : ""}`}
              >
                <Image
                  src={image}
                  alt=""
                  sizes="(min-width: 768px) 280px, 78vw"
                  className={`${picture} ${item.id === "radio" ? "" : "h-full object-cover object-top"}`}
                />
              </div>
              <h3 className="mt-6 text-2xl leading-tight font-extrabold tracking-tight">
                {item.name}
              </h3>
              <p className="mt-2 text-lg leading-relaxed">{item.text}</p>
              {item.link ? (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-h-11 items-center font-extrabold text-azul underline decoration-2 underline-offset-4 hover:text-tinta"
                >
                  {item.status}
                </a>
              ) : (
                <p className="mt-3 flex min-h-11 items-center font-extrabold">{item.status}</p>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function About() {
  const { title, paragraphs, facts } = site.about;

  return (
    <section
      aria-labelledby="quien-soy"
      className="container-page grid gap-12 py-20 sm:py-32 lg:grid-cols-[1.4fr_1fr] lg:gap-20"
    >
      <div>
        <h2 id="quien-soy" className={sectionTitle}>
          {title}
        </h2>
        {paragraphs.map((paragraph) => (
          <p
            key={paragraph}
            className="mt-6 max-w-2xl text-lg leading-relaxed sm:text-xl sm:leading-relaxed"
          >
            {paragraph}
          </p>
        ))}
      </div>
      <dl className="grid grid-cols-2 gap-6 lg:grid-cols-1 lg:content-start lg:gap-0">
        {facts.map((fact) => (
          <div
            key={fact.label}
            className="flex flex-col-reverse justify-end border-t-2 border-tinta py-5"
          >
            <dt className="mt-2 text-lg leading-snug">{fact.label}</dt>
            <dd className="text-6xl leading-none font-extrabold tracking-tighter text-azul sm:text-7xl">
              {fact.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Services() {
  const { title, items } = site.services;

  return (
    <section
      aria-labelledby="que-hacemos"
      className="container-page grid gap-10 py-20 sm:py-32 lg:grid-cols-[1fr_1.8fr] lg:gap-16"
    >
      <h2 id="que-hacemos" className={sectionTitle}>
        {title}
      </h2>
      <ul>
        {items.map((item) => (
          <li
            key={item.title}
            className="border-t-2 border-tinta py-7 last:pb-0 sm:grid sm:grid-cols-2 sm:gap-8 sm:py-9"
          >
            <h3 className="text-2xl leading-tight font-extrabold tracking-tight sm:text-3xl">
              {item.title}
            </h3>
            <p className="mt-2 text-lg leading-relaxed sm:mt-0.5">{item.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Process() {
  const { title, steps } = site.process;
  const pictures: { background: string; screen: ReactNode }[] = [
    { background: "bg-blanco", screen: <DraftScreen stage="sketch" /> },
    { background: "bg-cielo", screen: <DraftScreen stage="prototype" /> },
    { background: "bg-azul", screen: <RatingScreen /> },
  ];

  return (
    <section
      id="como-trabajamos"
      aria-labelledby="como-trabajamos-titulo"
      className="scroll-mt-0 bg-fondo py-20 sm:py-32"
    >
      <div className="container-page">
        <h2 id="como-trabajamos-titulo" className={sectionTitle}>
          {title}
        </h2>
        <ol className="mt-10 grid gap-14 sm:mt-16 lg:grid-cols-3 lg:gap-6">
          {steps.map((step, index) => (
            <li
              key={step.number}
              className="grid content-start gap-6 md:max-lg:grid-cols-2 md:max-lg:items-center md:max-lg:gap-10"
            >
              <div
                className={`flex h-[400px] justify-center overflow-hidden rounded-2xl pt-10 ${pictures[index]?.background}`}
              >
                <div className="reveal">{pictures[index]?.screen}</div>
              </div>
              <div>
                <h3 className="flex items-baseline gap-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
                  <span className="font-mono text-lg font-bold tracking-normal text-azul">
                    {step.number}
                  </span>
                  {step.title}
                </h3>
                <p className="mt-2 max-w-md text-lg leading-relaxed">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Publishing() {
  const { title, lead, points, demo } = site.publishing;

  return (
    <section aria-labelledby="publicacion" className="overflow-clip bg-rojo text-blanco">
      <div className="container-page grid gap-12 pt-20 sm:pt-28 lg:grid-cols-[1fr_auto] lg:gap-14">
        <div className="lg:pb-28">
          <h2 id="publicacion" className={sectionTitle}>
            {title}
          </h2>
          <p className="mt-5 text-lg leading-relaxed sm:text-xl">{lead}</p>
          <ul className="mt-9">
            {points.map((point) => (
              <li key={point} className="border-t-2 border-blanco py-4 text-lg leading-snug">
                {point}
              </li>
            ))}
          </ul>
        </div>
        <ul className="flex justify-between gap-4 self-end sm:justify-center sm:gap-6">
          {(["appStore", "googlePlay"] as const).map((store) => (
            <li key={store}>
              <p className="mb-3 font-extrabold sm:text-xl">{demo[store].name}</p>
              <div className="h-[270px] w-[152px] sm:h-[480px] sm:w-[262px]">
                <div className="origin-top-left scale-[0.58] sm:scale-100">
                  <StoreScreen store={store} />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Contact() {
  const { title, text, cta } = site.contact;

  return (
    <section
      id="contacto"
      aria-labelledby="contacto-titulo"
      className="scroll-mt-0 bg-tinta text-blanco"
    >
      <div className="container-page py-24 sm:py-32">
        <h2
          id="contacto-titulo"
          className="text-5xl leading-none font-extrabold tracking-tighter text-balance sm:text-7xl"
        >
          {title}
        </h2>
        <p className="mt-6 text-lg sm:text-2xl">{text}</p>
        <WhatsappLink
          href={buildWhatsappUrl(whatsappNumber, site.whatsappMessage)}
          origin="contacto"
          className="mt-10 flex min-h-36 items-center justify-between gap-5 rounded-2xl bg-rojo px-6 py-7 text-[clamp(2rem,6vw,4.5rem)] leading-none font-extrabold tracking-tighter transition-colors hover:bg-blanco hover:text-tinta sm:mt-14 sm:min-h-48 sm:px-12"
        >
          {cta}
          <WhatsappIcon className="size-16 shrink-0 sm:size-24" />
        </WhatsappLink>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Builder />
        <Works />
        <Services />
        <Process />
        <Publishing />
        <About />
        <Contact />
      </main>
      <footer className="bg-tinta text-cielo">
        <div className="container-page">
          <div className="flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-cielo/30 py-7">
            <p>{site.contact.credit}</p>
            <a href={`mailto:${site.contact.email}`} className="underline underline-offset-4">
              {site.contact.email}
            </a>
            <a href="/privacidad" className="underline underline-offset-4">
              {site.privacy.title}
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
