import type { ReactNode } from "react";

/** Marco del celular. Es una ilustración: los lectores de pantalla la omiten. */
export function Phone({ children }: { children: ReactNode }) {
  return (
    <div
      aria-hidden="true"
      className="relative h-[568px] w-[262px] shrink-0 rounded-[2.75rem] bg-negro p-2 text-tinta"
    >
      <div className="relative h-full overflow-hidden rounded-[2.25rem] bg-blanco">{children}</div>
      <div className="absolute top-4 left-1/2 h-5 w-19 -translate-x-1/2 rounded-full bg-negro" />
    </div>
  );
}
