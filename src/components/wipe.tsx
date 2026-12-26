"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";

type Props = { idea: ReactNode; app: ReactNode; label: string };

const START = 43;

/**
 * Dos versiones de la misma escena, una sobre otra. La barra define cuánto se ve
 * de cada una. Sin JavaScript queda fija en la posición inicial.
 */
export function Wipe({ idea, app, label }: Props) {
  const root = useRef<HTMLDivElement>(null);

  return (
    <div ref={root} className="wipe" style={{ "--v": START } as CSSProperties}>
      {idea}
      <div className="wipe-app" aria-hidden="true">
        {app}
      </div>
      <div className="wipe-line" />
      <input
        type="range"
        min={0}
        max={100}
        defaultValue={START}
        aria-label={label}
        autoComplete="off"
        className="wipe-range"
        onInput={(event) => root.current?.style.setProperty("--v", event.currentTarget.value)}
      />
    </div>
  );
}
