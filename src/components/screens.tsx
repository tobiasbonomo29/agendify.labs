import { Jersey } from "@/components/jersey";
import { Phone } from "@/components/phone";
import { site } from "@/content/site";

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
            <path
              d="M36 58c2 32 2 62 2 95 22 2 42-3 64-3"
              fill="none"
              stroke="#0B66D8"
              strokeWidth="5"
            />
            <circle cx="102" cy="150" r="9" fill="#D62839" stroke="#FFFFFF" strokeWidth="4" />
          </svg>
        </div>
      </div>
    </Phone>
  );
}

/** Trazo irregular, como hecho a mano. Se define una sola vez por página. */
export function PencilFilter() {
  return (
    <svg className="absolute size-0" aria-hidden="true">
      <filter id="lapiz" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="4" />
        <feDisplacementMap in="SourceGraphic" scale="9" />
      </filter>
    </svg>
  );
}

/** La pantalla de votación antes de existir: a mano alzada o como prototipo. */
export function DraftScreen({ stage }: { stage: "sketch" | "prototype" }) {
  const sketch = stage === "sketch";

  return (
    <div aria-hidden="true" className="relative h-[568px] w-[262px] shrink-0">
      <svg viewBox="0 0 262 568" className="size-full overflow-visible">
        <g
          filter={sketch ? "url(#lapiz)" : undefined}
          fill={sketch ? "none" : "#FFFFFF"}
          stroke="#101B3D"
          strokeWidth="3"
          strokeLinecap="round"
        >
          <rect x="2" y="2" width="258" height="564" rx="42" />
          {sketch ? (
            <path d="M4 216h254" />
          ) : (
            <path
              d="M3.500 216V44A40.500 40.500 0 0 1 44 3.500h174A40.500 40.500 0 0 1 258.500 44v172Z"
              fill="#DCE7FF"
              stroke="none"
            />
          )}
          <svg x="47" y="48" width="168" height="168" viewBox="0 0 168 168">
            <Jersey size={168} line />
          </svg>
          <path
            d={
              sketch ? "M52 246c50-6 100 4 158-2M80 268c40 4 70-4 104 0" : "M52 246h158M80 268h102"
            }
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
