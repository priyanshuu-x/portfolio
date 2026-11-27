// The old 3D tower, reborn as a lattu: a painted spinning top with the five sections orbiting it.
// Pure CSS 3D. Hover or focus stops the spin; reduced motion shows the cards as a still grid.
import { LattuTop } from "@/components/motifs";

const doors = [
  { href: "#about", hi: "परिचय", en: "About me", line: "Who I am and what I build", look: "bg-sindoor text-kagaz" },
  { href: "#skills", hi: "हुनर", en: "Skills", line: "Agents, retrieval, evals, shipping", look: "bg-mor text-kagaz" },
  { href: "#projects", hi: "काम", en: "Projects", line: "Three systems, all measured", look: "bg-rani text-kagaz" },
  { href: "#demo", hi: "आज़माइए", en: "Agent demo", line: "Try to break my agent", look: "bg-panna text-kagaz" },
  { href: "#contact", hi: "बात करें", en: "Contact", line: "Hire OK please", look: "bg-kajal text-kagaz" },
];

export default function LattuHub() {
  return (
    <section aria-labelledby="lattu-h" className="sunburst-haldi relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-5 pt-16 lg:px-16">
        <h2 id="lattu-h" className="flex flex-wrap items-baseline gap-x-5">
          <span lang="hi" className="poster-type text-sindoor text-[clamp(3rem,7vw,5.25rem)]">लट्टू</span>
          <span className="font-display text-[clamp(1.6rem,3vw,2.4rem)] font-extrabold text-kajal">Pick a section</span>
        </h2>
        <p className="mt-6 max-w-[56ch] font-medium">The lattu spins the sections around. Point at it to stop it, then pick where to go.</p>
      </div>

      <div className="lattu-stage">
        <div className="lattu-rig">
          <div className="lattu-figure"><LattuTop className="h-full w-full" /></div>
          <ul className="lattu-orbit">
            {doors.map((d, i) => (
              <li key={d.href} className="lattu-card" style={{ ["--i" as string]: i }}>
                <a href={d.href} className={`inked flex h-full flex-col justify-between p-4 ${d.look}`}>
                  <span lang="hi" className="poster-type text-haldi text-[2.1rem]">{d.hi}</span>
                  <span>
                    <span className="block font-display text-xl font-extrabold">{d.en}</span>
                    <span className="block text-[0.92rem] leading-snug opacity-90">{d.line}</span>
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
