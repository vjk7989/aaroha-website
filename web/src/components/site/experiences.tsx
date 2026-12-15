import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SectionHeader } from "@/components/site/section-header";
import { Reveal } from "@/components/site/reveal";
import { experiences } from "@/lib/experiences";
import { asset } from "@/lib/asset";

function excerpt(s: string) {
  const first = s.split(/(?<=[.—])\s/)[0];
  return first.length > 120 ? `${first.slice(0, 117).trimEnd()}…` : first;
}

export function Experiences() {
  return (
    <section id="experiences" className="bg-terracotta py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Experiences"
          title="Four ways to hold time here"
          kicker="Each shaped by the same estate, told a different way."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {experiences.map((e, i) => (
            <Reveal key={e.slug} delay={(i % 2) * 0.08}>
              <Link
                href={`/experiences/${e.slug}/`}
                className="group block h-full overflow-hidden rounded-[18px] bg-cream transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={asset(e.hero)}
                    alt={`${e.title} at Aaroha estate`}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-olive/80 px-3 py-1 font-sans text-[11px] uppercase tracking-[0.2em] text-gold">
                    {e.format}
                  </span>
                </div>
                <div className="p-7">
                  <span className="font-display text-sm tracking-[0.2em] text-gold">{e.number}</span>
                  <h3 className="mt-3 font-display text-2xl uppercase tracking-[0.06em] text-olive">
                    {e.title}
                  </h3>
                  <p className="mt-3 font-serif text-base italic text-olive/75">{excerpt(e.story)}</p>
                  <span className="mt-6 inline-flex items-center gap-2 font-sans text-[12px] font-medium uppercase tracking-[0.2em] text-olive">
                    Explore
                    <ArrowUpRight className="size-4 text-gold transition group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
