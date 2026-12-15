import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { SectionHeader } from "@/components/site/section-header";
import { Reveal } from "@/components/site/reveal";
import { experiences } from "@/lib/experiences";

function excerpt(s: string) {
  const first = s.split(/(?<=[.—])\s/)[0];
  return first.length > 140 ? `${first.slice(0, 137).trimEnd()}…` : first;
}

export function Experiences() {
  return (
    <section id="experiences" className="bg-cream py-20 md:py-28">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-5 md:grid-cols-[5fr_7fr] md:gap-16 md:px-8">
        <div className="md:sticky md:top-28 md:self-start">
          <SectionHeader
            eyebrow="Experiences"
            title="Four ways to hold time here"
            kicker="Each shaped by the same estate, told a different way."
          />
          <p className="mt-6 max-w-sm font-sans text-[15px] leading-relaxed text-olive/70">
            An 8-hour social, or a 24-hour stay. Choose the occasion and we shape the estate around it.
          </p>
          <Link
            href="/#book"
            className="mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-olive px-6 font-sans text-[13px] font-medium text-white transition hover:bg-olive/90"
          >
            Plan your occasion
            <span className="size-1.5 rounded-full bg-gold" />
          </Link>
        </div>
        <div className="space-y-4">
          {experiences.map((e, i) => (
            <Reveal key={e.slug} delay={i * 0.06}>
              <Link
                href={`/experiences/${e.slug}/`}
                className="group flex gap-6 rounded-[20px] border border-line bg-white p-6 transition duration-300 hover:-translate-y-0.5 hover:shadow-md md:p-8"
              >
                <span className="pt-1.5 font-sans text-xs tabular-nums text-gold">{e.number}</span>
                <div className="flex-1">
                  <h3 className="font-display text-2xl text-olive">{e.title}</h3>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-olive/70">{excerpt(e.story)}</p>
                  <p className="mt-4 font-sans text-[11px] uppercase tracking-[0.2em] text-olive/60">
                    {e.format}
                  </p>
                </div>
                <ArrowUpRight className="size-5 shrink-0 text-gold transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                <span className="sr-only">Explore {e.title}</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
