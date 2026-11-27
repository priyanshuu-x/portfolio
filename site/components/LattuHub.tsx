"use client";
// The old 3D tower, reborn as a lattu: a painted spinning top with the five sections orbiting it.
// As you scroll past, the orbit stops and the cards fan out into one neat row under the top.
// Hover or focus stops the spin. Phones and reduced motion get the still grid from globals.css.
import { useEffect, useRef } from "react";
import { LattuTop } from "@/components/motifs";

const doors = [
  { href: "#about", hi: "परिचय", en: "About me", line: "Who I am", look: "bg-sindoor text-kagaz" },
  { href: "#skills", hi: "हुनर", en: "Skills", line: "What I work with", look: "bg-mor text-kagaz" },
  { href: "#projects", hi: "काम", en: "Projects", line: "Three measured systems", look: "bg-rani text-kagaz" },
  { href: "#demo", hi: "आज़माइए", en: "Agent demo", line: "Try to break my agent", look: "bg-panna text-kagaz" },
  { href: "#contact", hi: "बात करें", en: "Contact", line: "Hire OK please", look: "bg-kajal text-kagaz" },
];

const R = 300;            // orbit radius, px
const SPIN_MS = 32000;    // one full turn
const ROW_DROP = 78;      // how far below the orbit line the row sits

export default function LattuHub() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const rig = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sec = section.current, st = stage.current, rg = rig.current;
    if (!sec || !st || !rg) return;
    const cards = Array.from(st.querySelectorAll<HTMLElement>(".lattu-card"));
    const mq = matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    let raf = 0, last = 0, spin = 0, visible = false, held = false;

    const clear = () => {
      st.classList.remove("is-js");
      rg.style.transform = "";
      cards.forEach((c) => (c.style.transform = ""));
    };

    const frame = (t: number) => {
      raf = 0;
      if (!visible || !mq.matches) { last = 0; return; }
      const dt = last ? Math.min(t - last, 50) : 0;
      last = t;

      // 0 = orbit, 1 = row; runs while the section scrolls from 20% of the screen to 15% above it
      const vh = innerHeight, top = sec.getBoundingClientRect().top;
      const p = Math.min(1, Math.max(0, (vh * 0.2 - top) / (vh * 0.35)));
      const e = p * p * (3 - 2 * p);
      if (!held && p < 0.01) spin = (spin + (dt * 360) / SPIN_MS) % 360;

      const gap = Math.min(222, (st.clientWidth - 48) / 5);
      const rowScale = Math.min(1, (gap - 18) / 200);
      const s = 1 - e * (1 - rowScale);
      cards.forEach((c, i) => {
        const th = ((((i * 72 - spin) % 360) + 540) % 360) - 180;
        const rad = (th * Math.PI) / 180;
        const x = (1 - e) * R * Math.sin(rad) + e * (i - 2) * gap;
        const z = (1 - e) * R * Math.cos(rad);
        c.style.transform = `translate3d(${x.toFixed(1)}px, ${(e * ROW_DROP).toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${(th * (1 - e)).toFixed(2)}deg) scale(${s.toFixed(3)})`;
      });
      rg.style.transform = `rotateX(${(-16 + 10 * e).toFixed(2)}deg)`;
      raf = requestAnimationFrame(frame);
    };
    const kick = () => { if (!raf && visible && mq.matches) raf = requestAnimationFrame(frame); };
    const onMq = () => { if (mq.matches) { st.classList.add("is-js"); kick(); } else clear(); };

    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; kick(); });
    const hold = () => (held = true), release = () => (held = false);
    io.observe(sec);
    st.addEventListener("pointerenter", hold); st.addEventListener("pointerleave", release);
    st.addEventListener("focusin", hold); st.addEventListener("focusout", release);
    mq.addEventListener("change", onMq);
    onMq();
    return () => {
      io.disconnect(); cancelAnimationFrame(raf); mq.removeEventListener("change", onMq);
      st.removeEventListener("pointerenter", hold); st.removeEventListener("pointerleave", release);
      st.removeEventListener("focusin", hold); st.removeEventListener("focusout", release);
      clear();
    };
  }, []);

  return (
    <section ref={section} aria-labelledby="lattu-h" className="sunburst-haldi relative overflow-hidden">
      <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-x-10 gap-y-3 px-5 pt-12 lg:px-16">
        <h2 id="lattu-h" className="flex flex-wrap items-center gap-x-5">
          {/* the stacked ट्टू hangs well below the baseline, so the line box gets room for it */}
          <span lang="hi" className="poster-type inline-block pb-[0.3em] leading-[1.15] text-sindoor text-[clamp(2.75rem,6vw,4.5rem)]">लट्टू</span>
          <span className="font-display text-[clamp(1.5rem,2.8vw,2.2rem)] font-extrabold text-kajal">Pick a section</span>
        </h2>
        <p className="max-w-[34ch] pb-4 font-medium">Point at the lattu to stop the spin, then pick where to go.</p>
      </div>

      <div ref={stage} className="lattu-stage">
        <div ref={rig} className="lattu-rig">
          <div className="lattu-figure"><LattuTop className="h-full w-full" /></div>
          <ul className="lattu-orbit">
            {doors.map((d, i) => (
              <li key={d.href} className="lattu-card" style={{ ["--i" as string]: i }}>
                <a href={d.href} className={`inked flex h-full flex-col justify-between px-4 py-3 ${d.look}`}>
                  <span lang="hi" className="poster-type text-haldi text-[1.4rem] md:text-[1.7rem]">{d.hi}</span>
                  <span>
                    <span className="block font-display text-lg font-extrabold leading-tight">{d.en}</span>
                    <span className="block text-[0.88rem] leading-snug opacity-90">{d.line}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
