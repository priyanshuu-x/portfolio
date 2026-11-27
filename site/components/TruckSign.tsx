// Contact, painted like the back of an Indian truck: "Horn OK Please" becomes "Hire OK Please",
// with a nazar battu and nimbu-mirchi hung for luck.
import { Lotus, Nazar, NimbuMirchi } from "@/components/motifs";
import { links } from "@/lib/content";

export default function TruckSign() {
  return (
    <div className="relative mx-auto mt-12 max-w-3xl">
      {/* outer bumper-stripe frame */}
      <div className="inked p-3" style={{ background: "repeating-linear-gradient(-45deg,#F5B21B 0 14px,#2B1110 14px 28px)" }}>
        <div className="relative border-[3px] border-kajal bg-mor px-6 pb-8 pt-10 text-center sm:px-12">
          {/* painted corner flowers */}
          {["left-1 top-1", "right-1 top-1 -scale-x-100", "bottom-1 left-1 -scale-y-100", "bottom-1 right-1 -scale-100"].map((pos) => (
            <Lotus key={pos} className={`absolute w-16 sm:w-20 ${pos}`} />
          ))}
          <p className="poster-type text-haldi text-[clamp(2.6rem,7vw,4.6rem)] tracking-wide">HIRE</p>
          <div className="my-3 flex items-center justify-center gap-4">
            <span className="h-[3px] w-12 bg-kajal sm:w-20" />
            <span className="grid size-[4.5rem] place-items-center rounded-full border-[3px] border-kajal bg-rani sm:size-24">
              <span className="poster-type text-kagaz text-[2rem] sm:text-[2.6rem]">OK</span>
            </span>
            <span className="h-[3px] w-12 bg-kajal sm:w-20" />
          </div>
          <p className="poster-type text-kagaz text-[clamp(2.2rem,6vw,4rem)] tracking-wide">PLEASE</p>

          <a href={`mailto:${links.email}`} className="mt-7 inline-block break-all font-display text-[clamp(1.05rem,2.6vw,1.6rem)] font-extrabold text-kagaz underline decoration-haldi decoration-4 underline-offset-8 hover:text-haldi">
            {links.email}
          </a>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <a href={links.github} target="_blank" rel="noopener" className="inked bg-kagaz px-6 py-2.5 font-bold text-kajal hover:bg-haldi">GitHub</a>
            <a href={links.linkedin} target="_blank" rel="noopener" className="inked bg-kagaz px-6 py-2.5 font-bold text-kajal hover:bg-haldi">LinkedIn</a>
          </div>

          <p lang="hi" className="mx-auto mt-8 flex w-fit items-center gap-3 border-[3px] border-kajal bg-haldi px-4 py-1.5 font-bold text-kajal">
            <Nazar size={28} />
            बुरी नज़र वाले, तेरा मुँह काला
            <Nazar size={28} />
          </p>
        </div>
      </div>
      {/* hung for luck */}
      <NimbuMirchi className="absolute -bottom-36 left-1/2 w-9 -translate-x-1/2" />
    </div>
  );
}
