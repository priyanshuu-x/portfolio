"use client";
// Gives a section its one-time entrance. The look lives in globals.css (.pop-*); this only flips
// data-pop: "ready" (hidden, set by script so the page reads fine without it), "in" once 30% is on
// screen, then "done" so the entrance animations drop off and hover touches can take over.
import { useEffect, useRef, type ReactNode } from "react";

export default function PopIn({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    let t = 0;
    el.dataset.pop = "ready";
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        el.dataset.pop = "in";
        t = window.setTimeout(() => (el.dataset.pop = "done"), 2400);
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => { io.disconnect(); clearTimeout(t); delete el.dataset.pop; };
  }, []);

  return <div ref={ref} className={className}>{children}</div>;
}
