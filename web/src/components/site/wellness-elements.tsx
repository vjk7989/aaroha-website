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
    <section id="wellness" className="bg-olive py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          dark
          eyebrow="Wellness"
          title="Five elements, held by a practitioner"
        />
        <Reveal>
          <p className="mt-6 max-w-2xl font-serif text-lg italic text-white/80">
            A descent inward, and a rise back out — Aaroha&apos;s wellness journey moves the body
            through five elements, from breath to earth to fire, each held by a practitioner
            rather than left self-guided.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {elements.map((el, i) => {
            const Icon = icons[el.icon];
            return (
              <Reveal key={el.title} delay={(i % 3) * 0.08}>
                <article className="h-full rounded-[18px] border border-white/12 bg-white/5 p-7">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-2xl italic text-gold">{el.sanskrit}</span>
                    <Icon className="size-6 text-gold" aria-hidden />
                  </div>
                  <h3 className="mt-6 font-display text-lg uppercase tracking-[0.08em] text-white">
                    {el.title}
                  </h3>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-white/70">{el.line}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
        <ul className="mt-10 flex flex-wrap gap-3">
          {formats.map((f) => (
            <li
              key={f}
              className="rounded-full border border-gold px-5 py-2 font-sans text-[12px] uppercase tracking-[0.2em] text-gold"
            >
              {f}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
