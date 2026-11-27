// The old 3D tower, reborn as a lattu: a painted spinning top with the five sections orbiting it.
// Pure CSS 3D. Hover or focus stops the spin; reduced motion shows the cards as a still grid.
import { LattuTop } from "@/components/motifs";

const doors = [
  { href: "#about", hi: "परिचय", en: "About me", line: "Who I am", look: "bg-sindoor text-kagaz" },
  { href: "#skills", hi: "हुनर", en: "Skills", line: "What I work with", look: "bg-mor text-kagaz" },
  { href: "#projects", hi: "काम", en: "Projects", line: "Three measured systems", look: "bg-rani text-kagaz" },
  { href: "#demo", hi: "आज़माइए", en: "Agent demo", line: "Try to break my agent", look: "bg-panna text-kagaz" },
  { href: "#contact", hi: "बात करें", en: "Contact", line: "Hire OK please", look: "bg-kajal text-kagaz" },
];

export default function LattuHub() {
  return (
    <section aria-labelledby="lattu-h" className="sunburst-haldi relative overflow-hidden">
      <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-x-10 gap-y-3 px-5 pt-12 lg:px-16">
        <h2 id="lattu-h" className="flex flex-wrap items-center gap-x-5">
          {/* the stacked ट्टू hangs well below the baseline, so the line box gets room for it */}
          <span lang="hi" className="poster-type inline-block pb-[0.3em] leading-[1.15] text-sindoor text-[clamp(2.75rem,6vw,4.5rem)]">लट्टू</span>
          <span className="font-display text-[clamp(1.5rem,2.8vw,2.2rem)] font-extrabold text-kajal">Pick a section</span>
        </h2>
        <p className="max-w-[34ch] pb-4 font-medium">Point at the lattu to stop the spin, then pick where to go.</p>
      </div>

      <div className="lattu-stage">
        <div className="lattu-rig">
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
