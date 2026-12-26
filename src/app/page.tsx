import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import apatapo from "@/assets/apps/apatapo.webp";
import psicologa from "@/assets/apps/psicologa.webp";
import radio from "@/assets/apps/radio.webp";
import { LeadForm } from "@/components/lead-form";
import { Logo } from "@/components/logo";
import { DraftScreen, PencilFilter, RatingScreen, StoreScreen } from "@/components/screens";
import { WhatsappIcon } from "@/components/whatsapp-icon";
import { WhatsappLink } from "@/components/whatsapp-link";
import { Wipe } from "@/components/wipe";
import { site } from "@/content/site";
import { whatsappNumber } from "@/lib/env";
import { buildWhatsappUrl } from "@/lib/whatsapp";

const sectionTitle =
  "text-[clamp(2.75rem,8vw,6rem)] leading-[0.95] font-extrabold tracking-tighter text-balance";

function Header() {
  return (
    <header className="sticky top-0 z-10 bg-blanco">
      <div className="container-page flex h-18 items-center justify-between gap-2">
        <Logo />
        <a
          href="#contanos"
          className="inline-flex min-h-11 items-center rounded-xl bg-tinta px-3.5 text-sm font-extrabold whitespace-nowrap text-blanco transition-colors hover:bg-azul sm:px-5 sm:text-base"
        >
          {site.header.cta}
        </a>
      </div>
    </header>
  );
}

/** El inicio, a lápiz (`idea`) o terminado (`app`). Ambas versiones miden lo mismo. */
function HeroScene({ version }: { version: "idea" | "app" }) {
  const { titleIdea, titleApp, lead, primaryCta, secondaryCta, hint } = site.hero;
  const drawn = version === "idea";
  const Title = drawn ? "h1" : "p";
  const focus = drawn ? undefined : -1;

  return (
    <div className={`h-full ${drawn ? "bg-fondo text-tinta" : "bg-azul text-blanco"}`}>
      <div className="container-page flex h-full flex-col pt-9 sm:pt-12">
        <Title
          className={`text-[clamp(3.35rem,16.4vw,6rem)] leading-[0.92] font-extrabold tracking-tighter sm:text-[clamp(4.25rem,11vw,8.25rem)] sm:whitespace-nowrap ${drawn ? "pencil-text" : ""}`}
        >
          {titleIdea} <span className="max-sm:block">{titleApp}</span>
        </Title>
        <div className="mt-6 grid gap-7 sm:mt-10 lg:grid-cols-2 lg:gap-0">
          <p className="max-w-xl text-lg leading-relaxed lg:max-w-[17rem] xl:max-w-[19.5rem]">
            {lead}
          </p>
          <div className="flex gap-3 max-sm:flex-col lg:ml-auto lg:w-72 lg:flex-col">
            <a
              href="#contanos"
              tabIndex={focus}
              className={`button ${drawn ? "pencil-box hover:text-azul" : "bg-blanco text-tinta hover:bg-cielo"}`}
            >
              {primaryCta}
            </a>
            <a
              href="#como-trabajamos"
              tabIndex={focus}
              className="button underline decoration-2 underline-offset-4 hover:no-underline"
            >
              {secondaryCta}
            </a>
          </div>
        </div>
        <div className="pointer-events-none relative mt-8 h-[400px] sm:mt-10 lg:-mt-32 lg:h-[500px]">
          <div className="absolute left-[46%] origin-top -translate-x-1/2 lg:scale-[1.18]">
            {drawn ? <DraftScreen stage="sketch" /> : <RatingScreen />}
          </div>
          <p className="absolute right-0 bottom-7 hidden w-72 text-center font-mono text-sm font-medium lg:block">
            {hint}
          </p>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="overflow-clip">
      <Wipe
        label={site.hero.slider}
        idea={<HeroScene version="idea" />}
        app={<HeroScene version="app" />}
      />
    </section>
  );
}

/** Cada app ocupa una lámina de su propio color de marca. */
const workStyles: Record<
  (typeof site.works.items)[number]["id"],
  { image: StaticImageData; sheet: string; picture: string }
> = {
  psicologa: {
    image: psicologa,
    sheet: "bg-[#2c7a5b] text-blanco",
    picture: "w-[250px] self-end rounded-t-[2rem] sm:w-[340px]",
  },
  apatapo: {
    image: apatapo,
    sheet: "bg-[#c6f432] text-tinta",
    picture: "w-[250px] self-end rounded-t-[2rem] sm:w-[340px]",
  },
  radio: {
    image: radio,
    sheet: "bg-[#0a8fd6] text-tinta",
    picture: "w-[210px] self-center rounded-[22%] sm:w-[320px]",
  },
};

function Works() {
  const { title, items, numbers } = site.works;

  return (
    <section aria-labelledby="trabajos" className="py-20 sm:py-32">
      <div className="container-page">
        <h2 id="trabajos" className={`${sectionTitle} max-w-4xl`}>
          {title}
        </h2>
      </div>
      <ul className="stack mt-10 sm:mt-16">
        {items.map((item) => {
          const { image, sheet, picture } = workStyles[item.id];

          return (
            <li key={item.id} className={sheet}>
              <div className="container-page grid min-h-[36rem] gap-8 pt-9 sm:pt-12 md:grid-cols-[1.3fr_1fr]">
                <div className="flex flex-col gap-5 md:pb-12">
                  <h3 className="text-[clamp(2.75rem,8.4vw,6.75rem)] leading-[0.9] font-extrabold tracking-tighter">
                    {item.name}
                  </h3>
                  <p className="max-w-md text-lg leading-relaxed md:mt-auto md:text-xl md:leading-relaxed">
                    {item.text}
                  </p>
                  {item.link ? (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center self-start font-extrabold underline decoration-2 underline-offset-4 hover:no-underline focus-visible:outline-current"
                    >
                      {item.status}
                    </a>
                  ) : (
                    <p className="flex min-h-11 items-center font-extrabold">{item.status}</p>
                  )}
                </div>
                <div className="flex h-[300px] justify-center overflow-hidden md:h-auto md:max-h-[33rem]">
                  <Image
                    src={image}
                    alt=""
                    sizes="(min-width: 640px) 340px, 250px"
                    className={`${picture} h-auto ${item.id === "radio" ? "" : "max-md:self-start"}`}
                  />
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <dl className="container-page mt-16 flex flex-col gap-3 sm:mt-24">
        {numbers.map((number) => (
          <div
            key={number.label}
            className="flex flex-row-reverse items-baseline justify-end gap-x-3 sm:gap-x-4 text-[clamp(1.5rem,5vw,3.75rem)] leading-none font-extrabold tracking-tighter"
          >
            <dt>{number.label}</dt>
            <dd className="text-azul">{number.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** Mensaje del cliente: a lápiz, a la izquierda. */
function ClientMessage({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`pencil-box w-fit max-w-[19rem] self-start rounded-[1.75rem] p-5 text-xl leading-snug sm:max-w-md sm:p-7 sm:text-2xl sm:leading-snug ${className}`}
    >
      <p className="sr-only">{site.process.client}:</p>
      {children}
    </div>
  );
}

/** Respuesta nuestra: terminada, a la derecha. */
function AgencyMessage({
  title,
  text,
  children,
  className = "",
}: {
  title: string;
  text: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`w-full max-w-[20rem] self-end overflow-hidden rounded-[1.75rem] rounded-br-md bg-tinta text-blanco sm:max-w-xl ${className}`}
    >
      <div className="p-5 sm:p-8">
        <p className="sr-only">{site.process.agency}:</p>
        <h3 className="text-3xl leading-none font-extrabold tracking-tighter sm:text-5xl">
          {title}
        </h3>
        <p className="mt-3 text-lg leading-relaxed sm:mt-4 sm:text-xl sm:leading-relaxed">{text}</p>
      </div>
      {children}
    </div>
  );
}

function Process() {
  const { title, hello, talk, sketch, prototype, change, build } = site.process;

  return (
    <section
      id="como-trabajamos"
      aria-labelledby="como-trabajamos-titulo"
      className="scroll-mt-0 bg-cielo py-20 sm:py-32"
    >
      <div className="container-page">
        <h2 id="como-trabajamos-titulo" className={`${sectionTitle} max-w-3xl`}>
          {title}
        </h2>
        <div className="mt-12 flex flex-col gap-5 sm:mt-20 sm:gap-7">
          <ClientMessage>
            <p>{hello}</p>
          </ClientMessage>
          <AgencyMessage {...talk} />
          <ClientMessage>
            <div className="-mt-1 mb-4 h-60 overflow-hidden sm:h-80">
              <div className="flex origin-top scale-90 justify-center pt-1 sm:scale-100">
                <DraftScreen stage="sketch" />
              </div>
            </div>
            <p>{sketch}</p>
          </ClientMessage>
          <AgencyMessage {...prototype} className="xl:-mt-72">
            <div className="flex h-72 justify-center overflow-hidden bg-blanco pt-8 sm:h-96">
              <DraftScreen stage="prototype" />
            </div>
          </AgencyMessage>
          <ClientMessage className="xl:-mt-28">
            <p>{change}</p>
          </ClientMessage>
          <AgencyMessage {...build}>
            <div className="flex h-80 justify-center overflow-hidden bg-azul pt-8 sm:h-[27rem]">
              <RatingScreen />
            </div>
          </AgencyMessage>
        </div>
      </div>
    </section>
  );
}

function Publishing() {
  const { title, lead, tasks, us, yours, you, demo } = site.publishing;
  const row =
    "flex items-baseline justify-between gap-4 py-3.5 text-xl leading-tight sm:py-5 sm:text-3xl";

  return (
    <section aria-labelledby="publicacion" className="overflow-clip bg-rojo text-blanco">
      <div className="container-page pt-20 sm:pt-32">
        <h2 id="publicacion" className={sectionTitle}>
          {title}
        </h2>
        <p className="mt-6 max-w-2xl text-xl leading-snug sm:text-3xl sm:leading-snug">{lead}</p>
        <div className="mt-12 grid gap-14 sm:mt-20 lg:grid-cols-[1fr_auto] lg:gap-16">
          <ul className="lg:pb-28">
            {tasks.map((task) => (
              <li key={task} className={`${row} border-t-2 border-blanco`}>
                {task} <span className="font-extrabold">{us}</span>
              </li>
            ))}
            <li className={`${row} border-t-2 border-blanco`}>
              {yours}
              <span className="pencil-box -my-1 rounded-full px-5 py-1 font-extrabold">{you}</span>
            </li>
          </ul>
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
      <PencilFilter />
      <Header />
      <main>
        <Hero />
        <Works />
        <Process />
        <Publishing />
        <LeadForm whatsappNumber={whatsappNumber} />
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
