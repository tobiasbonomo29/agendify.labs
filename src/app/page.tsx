import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import apatapo from "@/assets/apps/apatapo.webp";
import psicologa from "@/assets/apps/psicologa.webp";
import radio from "@/assets/apps/radio.webp";
import { Logo } from "@/components/logo";
import { MeetingForm } from "@/components/meeting-form";
import { DraftScreen, RatingScreen, StoreScreen } from "@/components/screens";
import { SocialIcon } from "@/components/social-icon";
import { WhatsappIcon } from "@/components/whatsapp-icon";
import { WhatsappLink } from "@/components/whatsapp-link";
import { Wipe } from "@/components/wipe";
import { site } from "@/content/site";
import { whatsappNumber } from "@/lib/env";
import { buildWhatsappUrl } from "@/lib/whatsapp";

const sectionTitle =
  "text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.05] font-extrabold tracking-tighter text-balance";

function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-linea bg-blanco">
      <div className="container-page flex h-18 items-center justify-between gap-2">
        <Logo />
        <a
          href="#reunion"
          className="inline-flex min-h-11 items-center rounded-xl bg-tinta px-3.5 text-sm font-extrabold whitespace-nowrap text-blanco transition-colors hover:bg-azul sm:px-5 sm:text-base"
        >
          {site.header.cta}
        </a>
      </div>
    </header>
  );
}

/** El inicio, en contorno (`idea`) o terminado (`app`). Ambas versiones miden lo mismo. */
function HeroScene({ version }: { version: "idea" | "app" }) {
  const { titleIdea, titleApp, lead, primaryCta, secondaryCta, hint } = site.hero;
  const drawn = version === "idea";
  const Title = drawn ? "h1" : "p";
  const focus = drawn ? undefined : -1;

  return (
    <div className={`h-full ${drawn ? "bg-fondo" : "bg-blanco"}`}>
      <div className="container-page flex h-full flex-col pt-9 sm:pt-12">
        <Title
          className={`text-[clamp(3.35rem,16.4vw,6rem)] leading-[0.92] font-extrabold tracking-tighter sm:text-[clamp(4.25rem,11vw,8.25rem)] sm:whitespace-nowrap ${drawn ? "outline-text" : ""}`}
        >
          {titleIdea} <span className="max-sm:block">{titleApp}</span>
        </Title>
        <div className="mt-6 grid gap-7 sm:mt-10 lg:grid-cols-2 lg:gap-0">
          <p className="max-w-xl text-lg leading-relaxed text-gris lg:max-w-[17rem] xl:max-w-[19.5rem]">
            {lead}
          </p>
          <div className="flex gap-3 max-sm:flex-col lg:ml-auto lg:w-72 lg:flex-col">
            <a
              href="#reunion"
              tabIndex={focus}
              className={`button ${drawn ? "outline-box bg-fondo" : "bg-azul text-blanco hover:bg-tinta"}`}
            >
              {primaryCta}
            </a>
            <a
              href="#como-trabajamos"
              tabIndex={focus}
              className="button underline decoration-1 underline-offset-4 hover:no-underline"
            >
              {secondaryCta}
            </a>
          </div>
        </div>
        <div className="pointer-events-none relative mt-8 h-[400px] sm:mt-10 lg:-mt-32 lg:h-[500px]">
          <div className="absolute left-[46%] origin-top -translate-x-1/2 lg:scale-[1.18]">
            {drawn ? <DraftScreen stage="sketch" /> : <RatingScreen />}
          </div>
          <p className="absolute right-0 bottom-7 hidden w-72 text-center font-mono text-sm font-medium text-gris lg:block">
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

const workImages: Record<(typeof site.works.items)[number]["id"], StaticImageData> = {
  psicologa,
  apatapo,
  radio,
};

function Works() {
  const { title, items, numbers } = site.works;

  return (
    <section aria-labelledby="trabajos" className="border-t border-linea py-20 sm:py-32">
      <div className="container-page">
        <h2 id="trabajos" className={`${sectionTitle} max-w-3xl`}>
          {title}
        </h2>
        <ul className="mt-10 sm:mt-16">
          {items.map((item) => (
            <li
              key={item.id}
              className="grid gap-8 border-t border-linea py-8 sm:py-12 md:grid-cols-[1fr_1.25fr] md:gap-12"
            >
              <div className="flex flex-col gap-3">
                <h3 className="text-2xl leading-tight font-extrabold tracking-tight sm:text-3xl">
                  {item.name}
                </h3>
                <p className="max-w-md text-lg leading-relaxed text-gris">{item.text}</p>
                {item.link ? (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center self-start font-extrabold text-azul underline underline-offset-4 hover:no-underline md:mt-auto"
                  >
                    {item.status}
                  </a>
                ) : (
                  <p className="flex min-h-11 items-center font-extrabold md:mt-auto">
                    {item.status}
                  </p>
                )}
              </div>
              <div
                className={`flex h-80 justify-center overflow-hidden rounded-2xl bg-fondo sm:h-[26rem] ${item.id === "radio" ? "items-center" : "items-start pt-10 sm:pt-12"}`}
              >
                <Image
                  src={workImages[item.id]}
                  alt=""
                  sizes="(min-width: 640px) 290px, 230px"
                  className={`h-auto ${item.id === "radio" ? "w-36 rounded-[22%] sm:w-44" : "w-[230px] rounded-t-3xl sm:w-[290px]"}`}
                />
              </div>
            </li>
          ))}
        </ul>
        <dl className="flex flex-col gap-3 border-t border-linea pt-10 sm:pt-14">
          {numbers.map((number) => (
            <div
              key={number.label}
              className="flex flex-row-reverse items-baseline justify-end gap-x-3 text-[clamp(1.375rem,3vw,2.25rem)] leading-tight font-extrabold tracking-tight"
            >
              <dt>{number.label}</dt>
              <dd className="text-azul">{number.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** Mensaje del cliente: en contorno, a la izquierda. */
function ClientMessage({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`outline-box w-fit max-w-[19rem] self-start rounded-[1.75rem] p-5 text-lg leading-snug sm:max-w-md sm:p-7 sm:text-xl sm:leading-snug ${className}`}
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
      className={`w-full max-w-[20rem] self-end overflow-hidden rounded-[1.75rem] rounded-br-md border border-linea bg-blanco sm:max-w-xl ${className}`}
    >
      <div className="p-5 sm:p-8">
        <p className="sr-only">{site.process.agency}:</p>
        <h3 className="text-2xl leading-none font-extrabold tracking-tight sm:text-3xl">{title}</h3>
        <p className="mt-3 text-lg leading-relaxed text-gris">{text}</p>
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
      className="scroll-mt-0 bg-fondo py-20 sm:py-32"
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
            <div className="flex h-72 justify-center overflow-hidden border-t border-linea bg-blanco pt-8 sm:h-96">
              <DraftScreen stage="prototype" />
            </div>
          </AgencyMessage>
          <ClientMessage className="xl:-mt-28">
            <p>{change}</p>
          </ClientMessage>
          <AgencyMessage {...build}>
            <div className="flex h-80 justify-center overflow-hidden bg-cielo pt-8 sm:h-[27rem]">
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
    "flex items-baseline justify-between gap-4 py-4 text-lg leading-tight sm:py-5 sm:text-xl";

  return (
    <section aria-labelledby="publicacion" className="overflow-clip">
      <div className="container-page pt-20 sm:pt-32">
        <h2 id="publicacion" className={sectionTitle}>
          {title}
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gris sm:text-xl sm:leading-relaxed">
          {lead}
        </p>
        <div className="mt-12 grid gap-14 sm:mt-20 lg:grid-cols-[1fr_auto] lg:gap-16">
          <ul className="lg:pb-28">
            {tasks.map((task) => (
              <li key={task} className={`${row} border-t border-linea`}>
                {task} <span className="font-extrabold text-azul">{us}</span>
              </li>
            ))}
            <li className={`${row} border-t border-linea`}>
              {yours}
              <span className="outline-box -my-1 rounded-full px-5 py-1 font-extrabold">{you}</span>
            </li>
          </ul>
          <ul className="flex justify-between gap-4 self-end sm:justify-center sm:gap-6">
            {(["appStore", "googlePlay"] as const).map((store) => (
              <li key={store}>
                <p className="mb-3 font-extrabold">{demo[store].name}</p>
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
          className="text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.05] font-extrabold tracking-tighter text-balance"
        >
          {title}
        </h2>
        <p className="mt-5 text-lg text-cielo sm:text-xl">{text}</p>
        <WhatsappLink
          href={buildWhatsappUrl(whatsappNumber, site.whatsappMessage)}
          origin="contacto"
          className="mt-10 flex min-h-28 items-center justify-between gap-5 rounded-2xl bg-blanco px-6 py-6 text-[clamp(1.625rem,4vw,2.75rem)] leading-none font-extrabold tracking-tighter text-tinta transition-colors hover:bg-cielo sm:mt-12 sm:min-h-36 sm:px-10"
        >
          {cta}
          <WhatsappIcon className="size-12 shrink-0 sm:size-16" />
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
        <Works />
        <Process />
        <Publishing />
        <MeetingForm whatsappNumber={whatsappNumber} />
        <Contact />
      </main>
      <footer className="bg-tinta text-cielo">
        <div className="container-page">
          <ul className="flex flex-wrap gap-x-7 border-t border-cielo/30 pt-5">
            {site.social.map(
              ({ id, name, url }) =>
                url && (
                  <li key={id}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2.5 font-extrabold text-blanco hover:underline hover:underline-offset-4"
                    >
                      <SocialIcon name={id} />
                      {name}
                    </a>
                  </li>
                ),
            )}
          </ul>
          <div className="flex flex-wrap justify-between gap-x-6 gap-y-2 pt-4 pb-8">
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
