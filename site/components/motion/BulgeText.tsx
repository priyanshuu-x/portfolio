"use client";
// Truck-paint lettering that swells under the cursor: each letter scales with a Gaussian falloff
// from the pointer and eases back when it leaves. Listens on the nearest [data-bulge-host].
import { useEffect, useRef } from "react";

const SIGMA = 60;   // px, how wide the swell is
const LIFT = 0.45;  // extra scale right under the cursor

export default function BulgeText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || !matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const letters = Array.from(root.querySelectorAll<HTMLElement>("[data-l]"));
    const cur = letters.map(() => 1);
    const host = root.closest<HTMLElement>("[data-bulge-host]") ?? root;
    let px = -1e4, py = -1e4, raf = 0;

    const tick = () => {
      raf = 0;
      let moving = false;
      letters.forEach((l, i) => {
        const r = l.getBoundingClientRect(); // scaling about the centre leaves the centre where it was
        const d2 = (px - (r.left + r.width / 2)) ** 2 + (py - (r.top + r.height / 2)) ** 2;
        const target = 1 + LIFT * Math.exp(-d2 / (2 * SIGMA * SIGMA));
        cur[i] += (target - cur[i]) * 0.2;
        if (Math.abs(target - cur[i]) > 0.002) moving = true;
        l.style.transform = cur[i] > 1.001 ? `scale(${cur[i].toFixed(3)})` : "";
      });
      if (moving) raf = requestAnimationFrame(tick);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const onMove = (e: PointerEvent) => { px = e.clientX; py = e.clientY; kick(); };
    const onLeave = () => { px = py = -1e4; kick(); };
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    return () => {
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {Array.from(text).map((ch, i) => <span key={i} data-l className="inline-block">{ch}</span>)}
      </span>
    </span>
  );
}
