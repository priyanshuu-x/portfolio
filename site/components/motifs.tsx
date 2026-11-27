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
      {/* the guardrail, as a nazar battu: the charm that keeps bad intentions out */}
      <NazarShape r={40} />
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
export function Starburst({ points = 16, fill = "#E0287E", rim = "#36C5D6", className = "", turn = false, children }: { points?: number; fill?: string; rim?: string; className?: string; turn?: boolean; children?: ReactNode }) {
  const poly = Array.from({ length: points * 2 }, (_, i) => {
    const a = (Math.PI * i) / points - Math.PI / 2;
    const r = i % 2 ? 36 : 50;
    return `${(50 + r * Math.cos(a)).toFixed(2)}% ${(50 + r * Math.sin(a)).toFixed(2)}%`;
  }).join(",");
  return (
    <div className={`relative grid place-items-center ${className}`}>
      {/* with `turn`, the spiky layers rotate slowly behind still text */}
      <div className={`absolute inset-0 ${turn ? "burst-turn" : ""}`}>
        <div className="absolute inset-0" style={{ clipPath: `polygon(${poly})`, background: rim }} />
        <div className="absolute inset-[6px]" style={{ clipPath: `polygon(${poly})`, background: fill }} />
      </div>
      <div className="relative text-center">{children}</div>
    </div>
  );
}

/** The nazar charm drawn inside another SVG, centred on 0,0. */
function NazarShape({ r }: { r: number }) {
  return (
    <g>
      <circle r={r} fill="#1E3A8A" stroke={INK} strokeWidth={r * 0.08} />
      <circle r={r * 0.74} fill="#F7F3EA" />
      <circle r={r * 0.52} fill="#4FA8E0" />
      <circle r={r * 0.28} fill={INK} />
      <circle cx={-r * 0.1} cy={-r * 0.12} r={r * 0.09} fill="#F7F3EA" />
    </g>
  );
}

/** A nazar battu (evil-eye charm). With `hang`, it dangles from a thread like the ones on doorways and trucks. */
export function Nazar({ size = 56, hang = 0, className = "", title }: { size?: number; hang?: number; className?: string; title?: string }) {
  const r = 48;
  return (
    <svg className={className} width={size} height={(size * (100 + hang)) / 100} viewBox={`-50 ${-50 - hang} 100 ${100 + hang}`}
      role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      {hang > 0 && <line x1="0" y1={-50 - hang} x2="0" y2={-r} stroke={INK} strokeWidth="3" />}
      <NazarShape r={r} />
    </svg>
  );
}

/** Nimbu-mirchi: a lemon and green chillies on a thread, hung for luck on Indian shops and trucks. */
export function NimbuMirchi({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="-30 0 60 170" aria-hidden="true" focusable="false">
      <line x1="0" y1="0" x2="0" y2="150" stroke={INK} strokeWidth="2.5" />
      <ellipse cx="0" cy="40" rx="17" ry="20" fill="#F5D21B" stroke={INK} strokeWidth="2.5" />
      <path d="M-6 34 Q0 28 6 34" fill="none" stroke="#FFF3A0" strokeWidth="3" strokeLinecap="round" />
      {[78, 102, 126].map((y, i) => (
        <path key={y} d={`M0 ${y - 8} C ${i % 2 ? 14 : -14} ${y} ${i % 2 ? 10 : -10} ${y + 18} ${i % 2 ? 2 : -2} ${y + 26} C ${i % 2 ? -4 : 4} ${y + 14} ${i % 2 ? -2 : 2} ${y + 2} 0 ${y - 8} Z`}
          fill="#2E8B2E" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      ))}
      <ellipse cx="0" cy="160" rx="7" ry="9" fill="#F5D21B" stroke={INK} strokeWidth="2.2" />
    </svg>
  );
}

/** A painted wooden lattu (spinning top). The stripes slide sideways to read as spin. */
export function LattuTop({ className = "" }: { className?: string }) {
  const body = "M30 78 C30 150 78 214 100 252 C122 214 170 150 170 78 Z";
  return (
    <svg className={className} viewBox="0 0 200 300" role="img" aria-label="A painted wooden lattu, spinning">
      <defs>
        <clipPath id="lattu-body"><path d={body} /></clipPath>
      </defs>
      <ellipse cx="100" cy="288" rx="58" ry="8" fill={INK} opacity=".28" />
      <line x1="100" y1="250" x2="100" y2="282" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <g clipPath="url(#lattu-body)">
        <rect x="0" y="60" width="200" height="40" fill="#E2401F" />
        <rect x="0" y="100" width="200" height="32" fill="#F5B21B" />
        <rect x="0" y="132" width="200" height="30" fill="#E0287E" />
        <rect x="0" y="162" width="200" height="34" fill="#0E7C7B" />
        <rect x="0" y="196" width="200" height="60" fill="#F5B21B" />
        <g className="lattu-spin">
          {Array.from({ length: 16 }, (_, i) => (
            <path key={i} d={`M${i * 24 - 60} 60 L${i * 24 - 30} 260`} stroke="#2B1110" strokeOpacity=".22" strokeWidth="7" />
          ))}
          {Array.from({ length: 16 }, (_, i) => (
            <path key={`l${i}`} d={`M${i * 24 - 48} 60 L${i * 24 - 18} 260`} stroke="#F1DFB6" strokeOpacity=".35" strokeWidth="3" />
          ))}
        </g>
        <path d="M30 78 C30 150 78 214 100 252" fill="none" stroke="#F1DFB6" strokeOpacity=".35" strokeWidth="10" />
      </g>
      <path d={body} fill="none" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      <ellipse cx="100" cy="78" rx="70" ry="17" fill="#F1DFB6" stroke={INK} strokeWidth="4" />
      <ellipse cx="100" cy="78" rx="46" ry="10" fill="none" stroke="#E0287E" strokeWidth="4" />
      <rect x="89" y="30" width="22" height="48" rx="8" fill="#C8873B" stroke={INK} strokeWidth="4" />
      <rect x="85" y="26" width="30" height="12" rx="6" fill="#E2401F" stroke={INK} strokeWidth="3.5" />
      <g className="lattu-whoosh" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round">
        <path d="M14 120 C2 140 4 170 22 190" />
        <path d="M186 120 C198 140 196 170 178 190" />
      </g>
    </svg>
  );
}
