"use client";

import { track } from "@vercel/analytics";
import type { ReactNode } from "react";

type Props = {
  href: string;
  /** Desde qué parte de la página se hizo click. */
  origin: "contacto" | "armador" | "plan";
  className?: string;
  children: ReactNode;
};

/** Registra el click antes de abrir WhatsApp. */
export function WhatsappLink({ href, origin, className, children }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() => track("whatsapp_click", { origin })}
    >
      {children}
    </a>
  );
}
