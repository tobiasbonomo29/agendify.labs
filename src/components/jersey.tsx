const BODY = "M68 30c10 20 54 20 64 0l22 9v161H46V39Z";
const SLEEVE = "M47 38.600C27 46 20 62 6 98l34 17 7-13Z";
const COLLAR = "M66 30c8 28 60 28 68 0l-10-5c-6 18-42 18-48 0Z";
const NUMBER =
  "M66 97 82 85h8v76H75v-56l-9 6ZM116 84c13 0 21 9 21 23v32c0 14-8 23-21 23s-21-9-21-23v-32c0-14 8-23 21-23Zm0 14c-4 0-6 4-6 10v30c0 6 2 10 6 10s6-4 6-10v-30c0-6-2-10-6-10Z";

type Props = { size: number; line?: boolean; className?: string };

/** Camiseta de la app de ejemplo. Con `line` se dibuja solo el contorno. */
export function Jersey({ size, line = false, className }: Props) {
  const fill = (color: string) => (line ? "#FFFFFF" : color);
  const outline = line
    ? { stroke: "#101B3D", strokeWidth: 3.5, strokeLinejoin: "round" as const }
    : {};

  return (
    <svg width={size} height={size} viewBox="0 0 200 200" className={className} aria-hidden="true">
      <path d={SLEEVE} fill={fill("#101B3D")} {...outline} />
      <path d={SLEEVE} fill={fill("#101B3D")} transform="matrix(-1 0 0 1 200 0)" {...outline} />
      <path d={BODY} fill="#FFFFFF" {...outline} />
      <path d={COLLAR} fill={fill("#101B3D")} {...outline} />
      <path d={NUMBER} fill={fill("#101B3D")} fillRule="evenodd" {...outline} />
    </svg>
  );
}
