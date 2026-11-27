"use client";
// The hero name, stamped down one letter at a time like a wood block, and each letter hops when the
// cursor runs over it. Devanagari is split by grapheme cluster so conjuncts and matras stay whole.
import type { CSSProperties, PointerEvent } from "react";

const split = (s: string) =>
  typeof Intl !== "undefined" && "Segmenter" in Intl
    ? Array.from(new Intl.Segmenter("hi", { granularity: "grapheme" }).segment(s), (x) => x.segment)
    : Array.from(s);

function hop(e: PointerEvent<HTMLSpanElement>) {
  const el = e.currentTarget;
  if (el.classList.contains("hop-on")) return;
  el.classList.add("hop-on");
  el.addEventListener("animationend", () => el.classList.remove("hop-on"), { once: true });
}

function Letters({ text, start, className, lang }: { text: string; start: number; className: string; lang?: string }) {
  return (
    <span aria-hidden="true" lang={lang} className={className}>
      {split(text).map((ch, i) =>
        ch === " " ? (
          <span key={i}> </span>
        ) : (
          <span key={i} className="stamp-in" style={{ "--i": start + i, "--r": `${i % 2 ? 7 : -6}deg` } as CSSProperties}>
            <span className="hop" style={{ "--hr": `${i % 2 ? 5 : -5}deg` } as CSSProperties} onPointerEnter={hop}>{ch}</span>
          </span>
        ),
      )}
    </span>
  );
}

export default function HeroName() {
  return (
    <h1>
      <span className="sr-only"><span lang="hi">प्रियांशु</span>, Priyanshu Singh</span>
      <Letters text="प्रियांशु" lang="hi" start={0} className="poster-type block text-haldi text-[clamp(4.25rem,12vw,9.5rem)]" />
      <Letters text="PRIYANSHU SINGH" start={3} className="mt-4 block font-display text-[clamp(1.75rem,3.6vw,2.9rem)] font-black tracking-wide text-kagaz" />
    </h1>
  );
}
