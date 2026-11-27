"use client";
// "19/19" counts up from 0/19 when it scrolls into view. Shows the final number before script runs
// and under reduced motion; screen readers always get the final number.
import { useEffect, useRef, useState } from "react";

const RUN_MS = 900;

export default function CountUp({ to, of }: { to: number; of: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(to);

  useEffect(() => {
    const el = ref.current;
    if (!el || !matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    let raf = 0;
    setN(0);
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now() + 500; // starts as the starburst opens
        const tick = (t: number) => {
          const k = Math.min(1, Math.max(0, (t - t0) / RUN_MS));
          setN(Math.round(to * (1 - (1 - k) ** 3)));
          if (k < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); setN(to); };
  }, [to]);

  return (
    <span ref={ref}>
      <span className="sr-only">{to}/{of}</span>
      <span aria-hidden="true" className="tabular-nums">{n}/{of}</span>
    </span>
  );
}
