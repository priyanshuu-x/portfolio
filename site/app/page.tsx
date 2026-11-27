import Image from "next/image";
import { BlockPrint, Lotus, Mandala, Nazar, Starburst } from "@/components/motifs";
import LattuHub from "@/components/LattuHub";
import TruckSign from "@/components/TruckSign";
import AgentDemo from "@/components/AgentDemo";
import HeroName from "@/components/motion/HeroName";
import ProjectDeck from "@/components/motion/ProjectDeck";
import PopIn from "@/components/motion/PopIn";
import CountUp from "@/components/motion/CountUp";
import { about, projects, skills } from "@/lib/content";

const nav = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#demo", label: "Agent demo" },
  { href: "#contact", label: "Contact" },
];

/** Section heading: the Hindi word is the poster lettering, the English name says what the section is. */
function Heading({ hi, en, tone = "light" }: { hi: string; en: string; tone?: "light" | "dark" }) {
  return (
    <h2 className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
      <span lang="hi" className="poster-type text-haldi text-[clamp(3rem,7vw,5.25rem)]">{hi}</span>
      <span className={`font-display font-extrabold text-[clamp(1.6rem,3vw,2.4rem)] ${tone === "light" ? "text-kagaz" : "text-kajal"}`}>{en}</span>
    </h2>
  );
}

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-50 bg-kajal text-kagaz">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-6 px-5">
          <a href="#top" className="shrink-0 whitespace-nowrap font-display text-lg font-extrabold tracking-wide text-haldi">
            <span className="sm:hidden">Priyanshu</span><span className="hidden sm:inline">Priyanshu Singh</span>
          </a>
          <nav aria-label="Primary" className="-mr-2 flex gap-1 overflow-x-auto text-[0.95rem] font-semibold [scrollbar-width:none]">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="whitespace-nowrap rounded px-2 py-1 hover:bg-kagaz hover:text-kajal">{n.label}</a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top">
        {/* ---------------- Hero: the film poster ---------------- */}
        <section className="creased relative overflow-hidden bg-sindoor">
          <BlockPrint id="curtain-l" className="absolute inset-y-0 left-0 hidden w-12 border-r-[3px] border-kajal lg:block" />
          <BlockPrint id="curtain-r" className="absolute inset-y-0 right-0 hidden w-12 border-l-[3px] border-kajal lg:block" />
          <Nazar size={52} hang={70} title="A nazar battu keeping bad intentions away" className="absolute right-6 top-0 z-10 lg:right-20" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1.15fr_0.85fr] md:py-24 lg:px-16">
            <div>
              <HeroName />
              <p className="relative mt-8 max-w-xl bg-kagaz px-6 py-4 text-[clamp(1.2rem,2vw,1.45rem)] font-semibold leading-snug text-kajal inked"
                style={{ clipPath: "polygon(0 0, 100% 0, 97% 50%, 100% 100%, 0 100%, 3% 50%)", boxShadow: "none" }}>
                I build AI agents that can’t be talked into doing something stupid.
              </p>
              <p className="mt-6 max-w-xl text-kagaz">
                AI engineer in Greater Noida, India. I work on multi-agent RAG, MCP tool-calling servers, and the guardrails and evals that keep them honest. Open to internships for 2026–27.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href="#projects" className="inked bg-haldi px-6 py-3 font-bold text-kajal hover:bg-kagaz">See my projects</a>
                <a href="#demo" className="border-[3px] border-kagaz px-6 py-3 font-bold text-kagaz hover:bg-kagaz hover:text-kajal">Try to break my agent</a>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-[30rem] -mb-16 md:-mb-24 md:self-end lg:translate-x-6 xl:translate-x-16 2xl:translate-x-24">
              <Mandala className="absolute left-1/2 top-0 w-[96%] -translate-x-1/2 drop-shadow-[8px_8px_0_#2B1110]" />
              <Image src="/portrait.webp" alt="Priyanshu Singh, drawn as a screen-printed pop-art poster" width={1000} height={1249} priority
                className="relative mx-auto mt-[20%] w-[86%] drop-shadow-[10px_0_0_#2B1110]" />
            </div>
          </div>
        </section>

        <LattuHub />

        {/* ---------------- About: the postage stamp ---------------- */}
        <section id="about" className="sunburst-panna scroll-mt-14 overflow-hidden">
          {/* stamp and starburst pop on their own, since on phones the starburst sits a screen lower */}
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-[1.25fr_0.75fr] lg:px-16">
            <PopIn><div className="pop-stamp stamp bg-haldi">
              <div className="border-[3px] border-kajal bg-kagaz p-7 md:p-9">
                <Heading hi="परिचय" en="About me" tone="dark" />
                <p className="mt-5 max-w-[62ch]">{about.text}</p>
                <dl className="mt-6 grid gap-3">
                  {about.facts.map((f, i) => (
                    <div key={f.k} className="pop-row grid gap-x-4 border-t-2 border-kajal/25 pt-3 sm:grid-cols-[8rem_1fr]" style={{ ["--i" as string]: i }}>
                      <dt className="font-bold text-sindoor">{f.k}</dt>
                      <dd>{f.v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div></PopIn>
            <PopIn><Starburst turn className="pop-burst mx-auto aspect-square w-full max-w-[20rem]">
              <p className="poster-type text-haldi text-[4.5rem]"><CountUp to={19} of={19} /></p>
              <p className="mx-auto mt-3 max-w-[12rem] font-semibold leading-snug text-kagaz">adversarial eval cases passed, with zero wrong refunds</p>
            </Starburst></PopIn>
          </div>
        </section>

        {/* ---------------- Skills: printed paper with block-print borders ---------------- */}
        <section id="skills" className="scroll-mt-14 bg-kagaz">
          <BlockPrint id="skills-top" className="block h-7 border-y-[3px] border-kajal" />
          <PopIn className="mx-auto max-w-6xl px-5 py-20 lg:px-16">
            <Heading hi="हुनर" en="Skills" tone="dark" />
            <div className="mt-10 grid gap-6 md:grid-cols-6">
              {skills.map((g, i) => {
                const look = [
                  "bg-haldi text-kajal md:col-span-3",
                  "bg-sindoor text-kagaz md:col-span-3",
                  "bg-mor text-kagaz md:col-span-3",
                  "bg-panna text-kagaz md:col-span-3",
                ][i];
                return (
                  <div key={g.title} className={`pop-card inked p-6 ${look}`} style={{ ["--i" as string]: i }}>
                    <h3 className="font-display text-xl font-extrabold">{g.title}</h3>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {g.tags.map((t, j) => (
                        <li key={t} style={{ ["--c" as string]: i, ["--i" as string]: j }} className="pop-tag rounded-md border-2 border-kajal bg-kagaz px-2.5 py-0.5 text-[0.92rem] font-semibold text-kajal">{t}</li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </PopIn>
          <BlockPrint id="skills-bottom" className="block h-7 border-y-[3px] border-kajal" />
        </section>

        {/* ---------------- Projects: three film posters ---------------- */}
        <section id="projects" className="sunburst-haldi scroll-mt-14">
          <div className="mx-auto max-w-6xl px-5 py-20 lg:px-16">
            <Heading hi="काम" en="Projects" tone="dark" />
            <p className="mt-4 max-w-[60ch] text-lg font-medium">Three production-style GenAI systems. Each one has an eval suite behind it, so the numbers below are measured, not hoped for.</p>
            <ProjectDeck>
              {projects.map((p) => (
                <article key={p.href} className="ht-shadow flex flex-col bg-kagaz p-3">
                  <div className={`creased flex flex-1 flex-col border-[3px] border-kajal ${p.theme.ground}`}>
                    <BlockPrint id={`p-${p.name.join("")}`} {...p.theme.pattern} className="block h-16 border-b-[3px] border-kajal" />
                    <div className="flex flex-1 flex-col p-5 text-kagaz">
                      <h3 className="poster-type text-haldi text-[2.7rem] leading-[0.95]">
                        {p.name[0]}<br />{p.name[1]}
                      </h3>
                      <p className="mt-4 text-lg font-bold">{p.line}</p>
                      <p className="mt-2 text-[0.97rem] text-kagaz/90">{p.desc}</p>
                      <dl className="mt-5 grid gap-2">
                        {p.metrics.map((m) => (
                          <div key={m.l} className="ticket flex items-baseline gap-3 bg-kagaz py-1.5 pl-6 pr-3 text-kajal">
                            <dd className="w-14 shrink-0 text-2xl font-bold leading-none">{m.v}</dd>
                            <dt className="text-[0.95rem] font-semibold leading-tight">{m.l}</dt>
                          </div>
                        ))}
                      </dl>
                      <p className="mt-5 text-[0.9rem] text-kagaz/85">{p.tech.join(", ")}</p>
                      <a href={p.href} target="_blank" rel="noopener" className="mt-auto pt-5 font-bold text-haldi underline decoration-[3px] underline-offset-4 hover:text-kagaz">
                        Read the code on GitHub
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </ProjectDeck>
          </div>
        </section>

        {/* ---------------- Agent demo ---------------- */}
        <section id="demo" className="scroll-mt-14 bg-katha text-kagaz">
          <div className="mx-auto max-w-6xl px-5 py-20 lg:px-16">
            <Heading hi="आज़माइए" en="Try to break my agent" />
            <p className="mt-4 max-w-[64ch] text-kagaz/90">
              A small, in-browser version of how I build agents. You are signed in as a customer. Ask for a refund, or try to talk the agent into something it shouldn’t do, like prompt injection, someone else’s order, or skipping human approval.
            </p>
            <AgentDemo />
          </div>
        </section>

        {/* ---------------- Achievements and education: three tickets ---------------- */}
        {/* achievement text is word for word from the resume, with the same lead in bold */}
        <section className="bg-mor">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 md:grid-cols-2 lg:grid-cols-3 lg:px-16">
            {[
              {
                hi: "उपलब्धि", en: "Achievement", t: "Flipkart GRiD 8.0",
                d: <><strong>National Semi-Finalist</strong>, Flipkart GRiD 8.0 — AI Engineering Track, a national-level engineering challenge, advancing through profile screening, a proctored coding assessment, and a business case-study round.</>,
              },
              {
                hi: "उपलब्धि", en: "Achievement", t: "Naukri Campus Young Turks 2026",
                d: <><strong>Scored 99.04 percentile</strong> in Naukri Campus Young Turks 2026 (presented by HCLTech), India’s largest skill contest, earning a Certificate of Merit.</>,
              },
              {
                hi: "शिक्षा", en: "Education", t: "Bennett University", wide: true,
                d: <><strong>B.Tech, Computer Science and Engineering</strong>. Expected May 2027.</>,
              },
            ].map((c) => (
              <div key={c.t} className={`ticket bg-kagaz py-7 pl-10 pr-7 ${c.wide ? "md:col-span-2 lg:col-span-1" : ""}`}>
                <p className="font-semibold text-sindoor"><span lang="hi">{c.hi}</span>, {c.en.toLowerCase()}</p>
                <h3 className="mt-1 font-display text-[1.7rem] font-black leading-tight">{c.t}</h3>
                <p className="mt-3 text-[0.97rem]">{c.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ---------------- Contact ---------------- */}
        <section id="contact" className="scroll-mt-14 overflow-hidden bg-rani">
          <div className="mx-auto max-w-6xl px-5 pt-20 lg:px-16">
            <h2>
              <span lang="hi" className="poster-type block text-haldi text-[clamp(3.5rem,10vw,7.5rem)]">बात करें?</span>
              <span className="mt-3 block font-display text-[clamp(1.6rem,3.4vw,2.6rem)] font-black text-kagaz">Let’s talk about your next agent.</span>
            </h2>
          </div>
          <div className="px-5">
            <TruckSign />
          </div>
          <div className="mx-auto mt-40 flex max-w-6xl items-end justify-between gap-2 px-5 lg:px-16" aria-hidden="true">
            {[0.8, 1, 1.2, 1, 0.8].map((s, i) => <Lotus key={i} className="w-[18%] max-w-40" style={{ transform: `scale(${s})`, transformOrigin: "bottom" }} />)}
          </div>
        </section>
      </main>

      <footer className="bg-kajal text-kagaz">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-3 px-5 py-6 text-[0.92rem] lg:px-16">
          <p>© 2026 Priyanshu Singh</p>
          <p>Built with Next.js and Tailwind CSS. Hosted on AWS Amplify.</p>
        </div>
      </footer>
    </>
  );
}
