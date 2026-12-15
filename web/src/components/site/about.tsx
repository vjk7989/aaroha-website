import { asset } from "@/lib/asset";
import Image from "next/image";
import { SectionHeader } from "@/components/site/section-header";
import { Reveal } from "@/components/site/reveal";

const stats = [
  { value: "6", label: "En-suite rooms" },
  { value: "G+1", label: "Roof deck & observatory" },
  { value: "40 min", label: "From BLR airport" },
];

export function About() {
  return (
    <section id="retreat" className="bg-paper py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeader
            eyebrow="The retreat"
            title="A home for slow living"
            kicker="Mind · Body · Soul"
          />
          <Reveal delay={0.1}>
            <h3 className="mt-8 font-display text-2xl text-ink">
              Brick, timber &amp; open sky
            </h3>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Set on a quiet rise above Chikkaballapur, Nakshatra is honest,
              tactile architecture — exposed brick, reclaimed timber and a
              jali-screened atrium that pulls light and hill air through the
              house.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Six en-suite rooms open onto private terraces. A glass
              conservatory and rooftop deck carry a telescope for clear-sky
              nights. It&apos;s built for couples, small wellness cohorts and
              whole-villa escapes.
            </p>
            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-line pt-8">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="font-display text-3xl text-clay">{s.value}</dt>
                  <dd className="mt-1 text-xs uppercase tracking-[0.12em] text-ink-soft">
                    {s.label}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px]">
            <Image
              src={asset("/images/space-living.jpg")}
              alt="The jali-screened living space at Nakshatra with exposed brick and timber"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
