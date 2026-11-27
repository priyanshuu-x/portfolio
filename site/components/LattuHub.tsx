"use client";
// The old 3D tower, reborn as a lattu: a painted spinning top with the five sections orbiting it.
// Grab the stage and flick it: the top and its cards spin as fast as the flick, then settle back to
// the idle turn. As you scroll past, the orbit stops and the cards fan out into one row under the top.
// Phones keep the still grid, but the little lattu itself can be flicked. Reduced motion gets none of it.
import { useEffect, useRef } from "react";
import { LattuTop } from "@/components/motifs";

const doors = [
  { href: "#about", hi: "परिचय", en: "About me", line: "Who I am", look: "bg-sindoor text-kagaz" },
  { href: "#skills", hi: "हुनर", en: "Skills", line: "What I work with", look: "bg-mor text-kagaz" },
  { href: "#projects", hi: "काम", en: "Projects", line: "Three measured systems", look: "bg-rani text-kagaz" },
  { href: "#demo", hi: "आज़माइए", en: "Agent demo", line: "Try to break my agent", look: "bg-panna text-kagaz" },
  { href: "#contact", hi: "बात करें", en: "Contact", line: "Hire OK please", look: "bg-kajal text-kagaz" },
];

const R = 300;              // orbit radius, px
const IDLE = 360 / 32;      // idle spin, deg/s (one turn in 32 s)
const ROW_DROP = 78;        // how far below the orbit line the row sits
const DEG_PER_PX = 0.6;     // drag to spin
const MAX_VEL = 1440;       // deg/s, four turns a second
const SAMPLE_MS = 80;       // release velocity is measured over this window
const SETTLE_TAU = 500;     // ms; ~3 of these to settle back to idle
const CLICK_SLOP = 6;       // px; less movement than this is a click

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/**
 * A spinning top you can grab: `spin` follows the pointer while held, keeps the flick's speed on
 * release, and eases back toward `idle`. The caller owns the frame loop and calls `step`.
 */
function makeSpinner(el: HTMLElement, idle: number, onGrab: () => void) {
  const s = { spin: 0, vel: idle, grabbed: false };
  let start: { id: number; x0: number; spin0: number; moved: boolean; samples: { t: number; a: number }[] } | null = null;

  const onDown = (e: PointerEvent) => {
    if (e.button !== 0 || start) return;
    start = { id: e.pointerId, x0: e.clientX, spin0: s.spin, moved: false, samples: [] };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
  };
  const onMove = (e: PointerEvent) => {
    if (!start || e.pointerId !== start.id) return;
    const dx = e.clientX - start.x0;
    if (!start.moved) {
      if (Math.abs(dx) < CLICK_SLOP) return;
      start.moved = true;
      s.grabbed = true;
      el.classList.add("is-grabbing");
      try { el.setPointerCapture(e.pointerId); } catch {}
      onGrab();
    }
    // dragging right carries the front of the top to the right
    s.spin = start.spin0 - dx * DEG_PER_PX;
    s.vel = 0;
    const t = performance.now();
    start.samples.push({ t, a: s.spin });
    while (start.samples.length > 2 && t - start.samples[0].t > SAMPLE_MS) start.samples.shift();
  };
  const swallowClick = (e: MouseEvent) => { e.preventDefault(); e.stopPropagation(); };
  const onUp = (e: PointerEvent) => {
    if (!start || e.pointerId !== start.id) return;
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", onUp);
    window.removeEventListener("pointercancel", onUp);
    if (start.moved) {
      const sm = start.samples, a = sm[0], b = sm[sm.length - 1];
      const dt = b && a ? b.t - a.t : 0;
      // a hand that stopped before letting go has no flick left in it
      const stale = b ? performance.now() - b.t > SAMPLE_MS : true;
      s.vel = dt > 0 && !stale ? clamp(((b.a - a.a) / dt) * 1000, -MAX_VEL, MAX_VEL) : 0;
      el.addEventListener("click", swallowClick, { capture: true, once: true });
      setTimeout(() => el.removeEventListener("click", swallowClick, { capture: true }), 0);
    }
    s.grabbed = false;
    el.classList.remove("is-grabbing");
    start = null;
  };
  const noDrag = (e: DragEvent) => e.preventDefault();

  el.addEventListener("pointerdown", onDown);
  el.addEventListener("dragstart", noDrag);

  return {
    s,
    /** Advance by dt ms. `frozen` holds the angle where it is (focus, or cards in a row). */
    step(dt: number, frozen = false) {
      if (s.grabbed) {
        // still hand on the top: no movement means no speed
        if (start && start.samples.length && performance.now() - start.samples[start.samples.length - 1].t > SAMPLE_MS) s.vel = 0;
        return;
      }
      if (frozen) return;
      s.vel += (idle - s.vel) * (1 - Math.exp(-dt / SETTLE_TAU));
      s.spin += (s.vel * dt) / 1000;
    },
    busy: () => s.grabbed || Math.abs(s.vel - idle) > 0.5,
    destroy() {
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("dragstart", noDrag);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      el.classList.remove("is-grabbing");
    },
  };
}

/** Paint the top itself from the spinner: racing stripes, whoosh lines and a lean. */
function makeTopPainter(fig: HTMLElement, idle: number) {
  const stripes = fig.querySelector<SVGGElement>(".lattu-spin");
  const whoosh = fig.querySelector<SVGGElement>(".lattu-whoosh");
  let stripe = 0;
  const ref = idle || IDLE;
  return {
    paint(vel: number, dt: number) {
      stripe += (dt / 1000) * 48 * clamp(vel / ref, -6, 6);
      if (stripes) stripes.style.transform = `translateX(${(-(((stripe % 24) + 24) % 24)).toFixed(2)}px)`;
      if (whoosh) whoosh.style.opacity = (0.35 + 0.65 * clamp((Math.abs(vel) - IDLE) / 400, 0, 1)).toFixed(2);
      fig.style.rotate = `${clamp((-vel / MAX_VEL) * 6, -6, 6).toFixed(2)}deg`; // leans the way it was flicked
    },
    clear() {
      if (stripes) stripes.style.transform = "";
      if (whoosh) whoosh.style.opacity = "";
      fig.style.rotate = "";
    },
  };
}

export default function LattuHub() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const rig = useRef<HTMLDivElement>(null);

  // tablet and up: the orbit, driven by the spinner
  useEffect(() => {
    const sec = section.current, st = stage.current, rg = rig.current;
    if (!sec || !st || !rg) return;
    const cards = Array.from(st.querySelectorAll<HTMLElement>(".lattu-card"));
    const fig = st.querySelector<HTMLElement>(".lattu-figure")!;
    const mq = matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    let raf = 0, last = 0, visible = false, focusHeld = false, inOrbit = true;
    let spinner: ReturnType<typeof makeSpinner> | null = null;
    const top = makeTopPainter(fig, IDLE);

    const clear = () => {
      st.classList.remove("is-js");
      delete st.dataset.speed;
      rg.style.transform = "";
      cards.forEach((c) => (c.style.transform = ""));
      top.clear();
      spinner?.destroy();
      spinner = null;
    };

    const frame = (t: number) => {
      raf = 0;
      if (!visible || !spinner) { last = 0; return; }
      const dt = last ? Math.min(t - last, 50) : 0;
      last = t;

      // 0 = orbit, 1 = row; runs while the section scrolls from 20% of the screen to 15% above it
      const vh = innerHeight, topY = sec.getBoundingClientRect().top;
      const p = Math.min(1, Math.max(0, (vh * 0.2 - topY) / (vh * 0.35)));
      const e = p * p * (3 - 2 * p);
      inOrbit = p < 0.01;
      spinner.step(dt, focusHeld || !inOrbit);
      const { spin, vel } = spinner.s;
      const shownVel = focusHeld || !inOrbit ? 0 : vel;
      st.dataset.speed = String(Math.round(shownVel));
      top.paint(shownVel, dt);

      const gap = Math.min(222, (st.clientWidth - 48) / 5);
      const rowScale = Math.min(1, (gap - 18) / 200);
      const sc = 1 - e * (1 - rowScale);
      cards.forEach((c, i) => {
        const th = ((((i * 72 - spin) % 360) + 540) % 360) - 180;
        const rad = (th * Math.PI) / 180;
        const x = (1 - e) * R * Math.sin(rad) + e * (i - 2) * gap;
        const z = (1 - e) * R * Math.cos(rad);
        c.style.transform = `translate3d(${x.toFixed(1)}px, ${(e * ROW_DROP).toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${(th * (1 - e)).toFixed(2)}deg) scale(${sc.toFixed(3)})`;
      });
      rg.style.transform = `rotateX(${(-16 + 10 * e).toFixed(2)}deg)`;
      raf = requestAnimationFrame(frame);
    };
    const kick = () => { if (!raf && visible && spinner) raf = requestAnimationFrame(frame); };
    const onMq = () => {
      if (mq.matches) {
        st.classList.add("is-js");
        // only grab while the cards are still orbiting
        spinner ??= makeSpinner(st, IDLE, () => {});
        kick();
      } else clear();
    };
    // block the grab once the cards have started lining up
    const guard = (ev: PointerEvent) => { if (!inOrbit) ev.stopImmediatePropagation(); };

    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; kick(); });
    // keyboard focus pauses the spin so the cards can be reached; a mouse click on a card does not
    const hold = (ev: FocusEvent) => { focusHeld = (ev.target as Element).matches?.(":focus-visible") ?? false; };
    const release = () => (focusHeld = false);
    io.observe(sec);
    st.addEventListener("pointerdown", guard, { capture: true });
    st.addEventListener("focusin", hold); st.addEventListener("focusout", release);
    mq.addEventListener("change", onMq);
    onMq();
    return () => {
      io.disconnect(); cancelAnimationFrame(raf); mq.removeEventListener("change", onMq);
      st.removeEventListener("pointerdown", guard, { capture: true });
      st.removeEventListener("focusin", hold); st.removeEventListener("focusout", release);
      clear();
    };
  }, []);

  // phones: the cards stay a grid, but the little lattu can be flicked
  useEffect(() => {
    const fig = stage.current?.querySelector<HTMLElement>(".lattu-figure");
    if (!fig) return;
    const mq = matchMedia("(max-width: 767px) and (prefers-reduced-motion: no-preference)");
    let raf = 0, last = 0;
    let spinner: ReturnType<typeof makeSpinner> | null = null;
    const top = makeTopPainter(fig, 0);

    const frame = (t: number) => {
      raf = 0;
      if (!spinner) return;
      const dt = last ? Math.min(t - last, 50) : 0;
      last = t;
      spinner.step(dt);
      top.paint(spinner.s.vel, dt);
      if (spinner.busy()) raf = requestAnimationFrame(frame);
      else last = 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
    const onMq = () => {
      if (mq.matches) {
        fig.classList.add("is-flickable");
        spinner ??= makeSpinner(fig, 0, kick);
        fig.addEventListener("pointerup", kick);
      } else {
        fig.classList.remove("is-flickable");
        fig.removeEventListener("pointerup", kick);
        spinner?.destroy(); spinner = null;
        cancelAnimationFrame(raf); raf = 0;
        top.clear();
      }
    };
    mq.addEventListener("change", onMq);
    onMq();
    return () => {
      mq.removeEventListener("change", onMq);
      fig.removeEventListener("pointerup", kick);
      cancelAnimationFrame(raf);
      spinner?.destroy();
      fig.classList.remove("is-flickable");
      top.clear();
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
        <p className="max-w-[34ch] pb-4 font-medium">
          <span className="hidden md:inline">Grab the lattu and flick it, then pick where to go.</span>
          <span className="md:hidden">Flick the lattu, then pick where to go.</span>
        </p>
      </div>

      <div ref={stage} className="lattu-stage">
        <div ref={rig} className="lattu-rig">
          <div className="lattu-figure"><LattuTop className="h-full w-full" /></div>
          <ul className="lattu-orbit">
            {doors.map((d, i) => (
              <li key={d.href} className="lattu-card" style={{ ["--i" as string]: i }}>
                <a href={d.href} draggable={false} className={`inked flex h-full flex-col justify-between px-4 py-3 ${d.look}`}>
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
