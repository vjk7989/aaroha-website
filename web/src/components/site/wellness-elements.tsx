import { AudioLines, Flame, Footprints, Mountain, Waves, Wind, type LucideIcon } from "lucide-react";
import { SectionHeader } from "@/components/site/section-header";
import { Reveal } from "@/components/site/reveal";
import { elements } from "@/lib/experiences";

const icons: Record<(typeof elements)[number]["icon"], LucideIcon> = {
  audio: AudioLines,
  water: Waves,
  soil: Footprints,
  mud: Mountain,
  fire: Flame,
  air: Wind,
};

const formats = ["60-minute session", "Half-day journey", "Full 24-hour immersion"];

export function WellnessElements() {
  return (
    <section id="wellness" className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <SectionHeader
          align="center"
          eyebrow="Wellness"
          title="Five elements, held by a practitioner."
        />
        <Reveal>
          <p className="mx-auto mt-6 max-w-2xl text-center font-sans text-[15px] leading-relaxed text-olive/70">
            A descent inward, and a rise back out — Aaroha&apos;s wellness journey moves the body
            through five elements, from breath to earth to fire, each held by a practitioner
            rather than left self-guided.
          </p>
        </Reveal>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {elements.map((el, i) => {
            const Icon = icons[el.icon];
            return (
              <Reveal key={el.title} delay={(i % 3) * 0.08}>
                <article className="h-full rounded-[20px] border border-line bg-white p-7">
                  <div className="flex items-center justify-between">
                    <span className="flex size-9 items-center justify-center rounded-full bg-gold/15 font-sans text-xs tabular-nums text-gold">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <Icon className="size-5 text-gold" aria-hidden />
                  </div>
                  <p className="mt-8 font-serif text-xl italic text-gold">{el.sanskrit}</p>
                  <h3 className="mt-1 font-display text-xl text-olive">{el.title}</h3>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-olive/70">{el.line}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
        <ul className="mt-10 flex flex-wrap justify-center gap-3">
          {formats.map((f) => (
            <li
              key={f}
              className="rounded-full border border-line bg-white px-5 py-2 font-sans text-[13px] text-olive"
            >
              {f}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
