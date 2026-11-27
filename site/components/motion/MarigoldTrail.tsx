"use client";
// The cursor drops marigolds and rangoli dots across the hero; they tumble down and fade.
// Mouse and trackpad only, and nothing at all under reduced motion.
import { useEffect, useRef } from "react";

const FLOWER =
  `<svg viewBox="-12 -12 24 24" width="100%" height="100%">` +
  Array.from({ length: 10 }, (_, k) =>
    `<ellipse rx="3.3" ry="6.4" cy="-5" fill="${k % 2 ? "#F5B21B" : "#F08A1C"}" stroke="#2B1110" stroke-width="1" transform="rotate(${k * 36})"/>`,
  ).join("") +
  `<circle r="3.6" fill="#E2401F" stroke="#2B1110" stroke-width="1"/></svg>`;
const DOTS = ["#F1DFB6", "#E0287E", "#0E7C7B", "#F5B21B"];
const MAX_LIVE = 36;

export default function MarigoldTrail() {
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = layer.current;
    const host = el?.parentElement;
    if (!el || !host) return;
    if (!matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;

    let lx = -1e4, ly = -1e4, n = 0, live = 0;
    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      if (Math.hypot(x - lx, y - ly) < 34 || live >= MAX_LIVE) return;
      lx = x; ly = y; n++;

      const flower = n % 3 !== 0;
      const size = flower ? 18 + Math.random() * 12 : 8 + Math.random() * 5;
      const p = document.createElement("span");
      p.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${size}px;height:${size}px;margin:${-size / 2}px 0 0 ${-size / 2}px;`;
      if (flower) p.innerHTML = FLOWER;
      else Object.assign(p.style, { borderRadius: "50%", background: DOTS[n % DOTS.length], border: "2px solid #2B1110" });
      el.appendChild(p);
      live++;

      const dx = (Math.random() - 0.5) * 60, dy = 70 + Math.random() * 80, rot = (Math.random() - 0.5) * 320;
      const anim = p.animate(
        [
          { transform: "scale(.3) rotate(0deg)", opacity: 0 },
          { transform: "scale(1) rotate(0deg)", opacity: 1, offset: 0.12 },
          { transform: `translate(${dx}px, ${dy}px) scale(.7) rotate(${rot}deg)`, opacity: 0 },
        ],
        { duration: 1300 + Math.random() * 500, easing: "cubic-bezier(.3,.1,.6,1)" },
      );
      anim.onfinish = () => { p.remove(); live--; };
    };
    host.addEventListener("pointermove", onMove);
    return () => host.removeEventListener("pointermove", onMove);
  }, []);

  return <div ref={layer} aria-hidden="true" className="pointer-events-none absolute inset-0 z-[5] overflow-hidden" />;
}
