// Hand-built SVG motifs taken from the reference posters:
// block-print buti (the teal curtain), a rangoli-style mandala, lotus, and the pop starburst.
import type { CSSProperties, ReactNode } from "react";

const INK = "#2B1110";

/** A tiling block-print pattern: a small four-petal flower on a half-drop grid. */
export function BlockPrint({ id, fg = "#0E7C7B", bg = "#F1DFB6", accent = "#E2401F", className = "" }: { id: string; fg?: string; bg?: string; accent?: string; className?: string }) {
  return (
    <svg className={className} width="100%" height="100%" aria-hidden="true" focusable="false">
      <defs>
        <g id={`${id}-buti`}>
          {[0, 90, 180, 270].map((r) => (
            <ellipse key={r} cx="0" cy="-7" rx="3.6" ry="7" fill={fg} transform={`rotate(${r})`} />
          ))}
          {[45, 135, 225, 315].map((r) => (
            <ellipse key={r} cx="0" cy="-6" rx="1.6" ry="4" fill={accent} transform={`rotate(${r})`} />
          ))}
          <circle r="2.6" fill={bg} />
          <circle r="1.2" fill={accent} />
        </g>
        <pattern id={id} width="44" height="56" patternUnits="userSpaceOnUse">
          <rect width="44" height="56" fill={bg} />
          <use href={`#${id}-buti`} x="11" y="14" />
          <use href={`#${id}-buti`} x="33" y="42" />
          <circle cx="33" cy="14" r="1.8" fill={fg} />
          <circle cx="11" cy="42" r="1.8" fill={fg} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/** Rangoli-style mandala with a shield at the centre: a guardrail, drawn as a festive emblem. */
export function Mandala({ className = "" }: { className?: string }) {
  const ring = (n: number, r: number, rx: number, ry: number, fill: string, offset = 0) =>
    Array.from({ length: n }, (_, i) => (
      <ellipse key={`${r}-${i}`} cx="0" cy={-r} rx={rx} ry={ry} fill={fill} stroke={INK} strokeWidth="2.2"
        transform={`rotate(${(360 / n) * i + offset})`} />
    ));
  return (
    <svg className={className} viewBox="-200 -200 400 400" role="img" aria-label="A rangoli mandala with a shield at its centre">
      <circle r="196" fill="#F5B21B" stroke={INK} strokeWidth="4" />
      {Array.from({ length: 48 }, (_, i) => (
        <circle key={i} cx="0" cy="-184" r="4.5" fill={INK} transform={`rotate(${7.5 * i})`} />
      ))}
      {ring(24, 150, 16, 30, "#E0287E")}
      {ring(24, 150, 7, 16, "#F1DFB6", 0)}
      <circle r="122" fill="#0E7C7B" stroke={INK} strokeWidth="3" />
      {ring(16, 100, 14, 24, "#F5B21B", 11.25)}
      <circle r="78" fill="#E2401F" stroke={INK} strokeWidth="3" />
      {Array.from({ length: 32 }, (_, i) => (
        <circle key={i} cx="0" cy="-68" r="3" fill="#F1DFB6" transform={`rotate(${11.25 * i})`} />
      ))}
      <circle r="56" fill="#F1DFB6" stroke={INK} strokeWidth="3" />
      {/* the guardrail: a shield with a tick */}
      <path d="M0 -38 L30 -26 L30 2 C30 22 16 34 0 42 C-16 34 -30 22 -30 2 L-30 -26 Z" fill="#0B5D3B" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M-13 1 L-3 12 L15 -11" fill="none" stroke="#F5B21B" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** A lotus, as in the lower border of the mango poster. */
export function Lotus({ className = "", style }: { className?: string; style?: CSSProperties }) {
  const petal = (r: number, s: number, fill: string) => (
    <path key={`${r}-${fill}`} d="M0 0 C-14 -18 -12 -48 0 -64 C12 -48 14 -18 0 0 Z" fill={fill} stroke={INK} strokeWidth="2.4"
      transform={`rotate(${r}) scale(${s})`} />
  );
  return (
    <svg className={className} style={style} viewBox="-90 -80 180 96" aria-hidden="true" focusable="false">
      {petal(-62, 0.8, "#F7A8C8")}{petal(62, 0.8, "#F7A8C8")}
      {petal(-34, 0.95, "#EE6AA5")}{petal(34, 0.95, "#EE6AA5")}
      {petal(0, 1.05, "#E0287E")}
      <path d="M-70 4 C-30 14 30 14 70 4" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/** The pop-art starburst behind a figure; children are centred on top. */
export function Starburst({ points = 16, fill = "#E0287E", rim = "#36C5D6", className = "", children }: { points?: number; fill?: string; rim?: string; className?: string; children?: ReactNode }) {
  const poly = Array.from({ length: points * 2 }, (_, i) => {
    const a = (Math.PI * i) / points - Math.PI / 2;
    const r = i % 2 ? 36 : 50;
    return `${(50 + r * Math.cos(a)).toFixed(2)}% ${(50 + r * Math.sin(a)).toFixed(2)}%`;
  }).join(",");
  return (
    <div className={`relative grid place-items-center ${className}`}>
      <div className="absolute inset-0" style={{ clipPath: `polygon(${poly})`, background: rim }} />
      <div className="absolute inset-[6px]" style={{ clipPath: `polygon(${poly})`, background: fill }} />
      <div className="relative text-center">{children}</div>
    </div>
  );
}
