import { Jersey } from "@/components/jersey";
import { Phone } from "@/components/phone";
import { site } from "@/content/site";

export function MapScreen() {
  const { title, detail } = site.demo.map;

  return (
    <Phone>
      <svg viewBox="0 0 246 552" className="absolute inset-0 size-full">
        <rect width="246" height="552" fill="#DCE7FF" />
        <path d="M128 60c50-14 90 0 130 6v112c-44 10-92 12-126 0Z" fill="#B9D0FB" />
        <g fill="none" stroke="#FFFFFF" strokeLinecap="round">
          <path strokeWidth="16" d="M-10 196c70-14 150 6 270-12M112-10c-6 120 26 200 4 330-10 90 0 160 4 250" />
          <path
            strokeWidth="9"
            d="M-10 92c50 4 80-10 122-8M40-10c10 90-14 130 0 210s-4 220 4 370M-10 290c80-10 160 14 270-6M196 186c10 60-10 120 0 380"
          />
        </g>
        <path
          d="M44 288c-8-36-10-60-6-92 28-4 52-3 80-1 6 34 6 62 2 92 26 4 48 4 78 3"
          transform="translate(0 -1)"
          fill="none"
          stroke="#0B66D8"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="44" cy="287" r="8" fill="#FFFFFF" stroke="#0B66D8" strokeWidth="5" />
      </svg>
      <div className="absolute top-[232px] left-[164px] grid size-17 place-items-end justify-center overflow-hidden rounded-full border-4 border-blanco bg-rojo">
        <Jersey size={56} />
      </div>
      <div className="absolute inset-x-3 top-[330px] rounded-2xl bg-blanco p-4">
        <p className="text-[1.0625rem] font-extrabold tracking-tight">{title}</p>
        <p className="mt-0.5 text-sm">{detail}</p>
      </div>
    </Phone>
  );
}

export function PaymentScreen() {
  const { title, total, lines, cta } = site.demo.payment;

  return (
    <Phone>
      <div className="px-5 pt-16">
        <p className="font-extrabold">{title}</p>
        <p className="mt-7 text-[2.75rem] leading-none font-extrabold tracking-tighter">{total}</p>
        <div className="mt-8 border-t border-tinta/15 text-sm">
          {lines.map((line) => (
            <p key={line.concept} className="flex justify-between border-b border-tinta/15 py-3.5">
              <span>{line.concept}</span>
              <span>{line.amount}</span>
            </p>
          ))}
        </div>
        <p className="mt-8 rounded-xl bg-azul py-3.5 text-center font-extrabold text-blanco">{cta}</p>
      </div>
    </Phone>
  );
}

export function ChatScreen() {
  const { title, messages } = site.demo.chat;

  return (
    <Phone>
      <p className="border-b border-tinta/15 px-5 pt-14 pb-3 font-extrabold">{title}</p>
      <div className="flex flex-col gap-2 p-3 text-sm leading-snug">
        <div className="grid h-28 w-40 place-items-end justify-center overflow-hidden rounded-2xl rounded-bl-sm bg-azul">
          <Jersey size={104} />
        </div>
        {messages.map((message) => (
          <p
            key={message.text}
            className={
              message.mine
                ? "max-w-44 self-end rounded-2xl rounded-br-sm bg-tinta px-3.5 py-2.5 text-blanco"
                : "max-w-44 self-start rounded-2xl rounded-bl-sm bg-cielo px-3.5 py-2.5"
            }
          >
            {message.text}
          </p>
        ))}
      </div>
    </Phone>
  );
}

export function RatingScreen() {
  const { title, players, chosen, cta } = site.demo.rating;

  return (
    <Phone>
      <div className="flex h-52 items-end justify-center bg-rojo">
        <Jersey size={168} />
      </div>
      <div className="px-5 pt-5 text-center">
        <p className="text-xl leading-tight font-extrabold tracking-tight">{title}</p>
        <div className="mt-4 flex justify-center gap-1.5">
          {players.map((player) => (
            <span
              key={player}
              className={`grid size-9 place-items-center rounded-full font-extrabold ${player === chosen ? "bg-rojo text-blanco" : "bg-cielo"}`}
            >
              {player}
            </span>
          ))}
        </div>
        <p className="mt-5 rounded-xl bg-tinta py-3.5 font-extrabold text-blanco">{cta}</p>
      </div>
    </Phone>
  );
}

/** La app terminada, en la ficha de cada tienda. */
export function StoreScreen({ store }: { store: "appStore" | "googlePlay" }) {
  const { app, tagline, [store]: listing } = site.publishing.demo;
  const isApple = store === "appStore";

  return (
    <Phone>
      <div className="px-4 pt-14">
        <div className="flex items-center gap-3">
          <div
            className={`grid size-20 shrink-0 place-items-end justify-center overflow-hidden bg-rojo ${isApple ? "rounded-[1.25rem]" : "rounded-full"}`}
          >
            <Jersey size={isApple ? 74 : 66} />
          </div>
          <div>
            <p className="text-lg leading-tight font-extrabold tracking-tight">{app}</p>
            <p className="mt-1 text-[0.8125rem] leading-tight">{tagline}</p>
          </div>
        </div>
        <p
          className={
            isApple
              ? "mt-5 w-28 rounded-full bg-azul py-2 text-center text-sm font-extrabold text-blanco"
              : "mt-5 rounded-lg bg-[#0F7B4F] py-2.5 text-center text-sm font-extrabold text-blanco"
          }
        >
          {listing.action}
        </p>
        <div className="mt-6 flex gap-2.5">
          <div className="flex h-60 w-32 shrink-0 items-end justify-center overflow-hidden rounded-2xl bg-azul">
            <Jersey size={124} />
          </div>
          <svg viewBox="0 0 128 240" className="h-60 w-32 shrink-0 rounded-2xl bg-cielo">
            <g fill="none" stroke="#FFFFFF" strokeWidth="9">
              <path d="M-5 60c50-8 90 6 140-4M-5 150c50 8 90-6 140 2M36-5c-6 80 8 160 0 250M100-5c8 80-6 160 2 250" />
            </g>
            <path d="M36 58c2 32 2 62 2 95 22 2 42-3 64-3" fill="none" stroke="#0B66D8" strokeWidth="5" />
            <circle cx="102" cy="150" r="9" fill="#D62839" stroke="#FFFFFF" strokeWidth="4" />
          </svg>
        </div>
      </div>
    </Phone>
  );
}

/** La pantalla de votación antes de existir: a mano alzada o como prototipo. */
export function DraftScreen({ stage }: { stage: "sketch" | "prototype" }) {
  const sketch = stage === "sketch";

  return (
    <div aria-hidden="true" className="relative h-[568px] w-[262px] shrink-0">
      <svg viewBox="0 0 262 568" className="size-full overflow-visible">
        <defs>
          <filter id="pulso" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="4" />
            <feDisplacementMap in="SourceGraphic" scale="9" />
          </filter>
        </defs>
        <g
          filter={sketch ? "url(#pulso)" : undefined}
          fill={sketch ? "none" : "#FFFFFF"}
          stroke="#101B3D"
          strokeWidth="3"
          strokeLinecap="round"
        >
          <rect x="2" y="2" width="258" height="564" rx="42" />
          {sketch ? (
            <path d="M4 216h254" />
          ) : (
            <path d="M3.500 216V44A40.500 40.500 0 0 1 44 3.500h174A40.500 40.500 0 0 1 258.500 44v172Z" fill="#DCE7FF" stroke="none" />
          )}
          <svg x="47" y="48" width="168" height="168" viewBox="0 0 168 168">
            <Jersey size={168} line />
          </svg>
          <path
            d={sketch ? "M52 246c50-6 100 4 158-2M80 268c40 4 70-4 104 0" : "M52 246h158M80 268h102"}
            stroke={sketch ? "#101B3D" : "#B9D0FB"}
            strokeWidth={sketch ? 3 : 12}
          />
          {[0, 1, 2, 3, 4].map((n) => (
            <circle key={n} cx={55 + n * 38} cy="308" r="13" />
          ))}
          <rect
            x="28"
            y="340"
            width="206"
            height="50"
            rx="12"
            fill={sketch ? "none" : "#0B66D8"}
            stroke={sketch ? "#D62839" : "none"}
          />
        </g>
      </svg>
    </div>
  );
}
