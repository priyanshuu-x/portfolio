"use client";
// The project posters wait as a stacked deck, get dealt out and fanned like ganjifa cards when the
// row scrolls into view, then lift on hover while their neighbours lean away. The look lives in
// globals.css (.deck); this only flips the state. Tablet and up only; reduced motion skips it.
import { useEffect, useRef, type ReactNode } from "react";

export default function ProjectDeck({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)").matches) return;
    let t = 0;
    el.dataset.deck = "stacked";
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        el.dataset.deck = "dealt";
        t = window.setTimeout(() => (el.dataset.deck = "done"), 1300);
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => { io.disconnect(); clearTimeout(t); delete el.dataset.deck; };
  }, []);

  return <div ref={ref} className="deck mt-12 grid gap-10 md:grid-cols-3">{children}</div>;
}
