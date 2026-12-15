import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/site/section-header";
import { Reveal } from "@/components/site/reveal";
import { asset } from "@/lib/asset";

const spaces = [
  { tag: "Hall for 50", meta: "Indoors", title: "The hall", line: "Seats 50, AV-ready, with the lawn at its doors.", image: "/images/hall.jpg" },
  { tag: "Open lawn", meta: "Outdoors", title: "The lush lawn", line: "Haldi by morning, gatherings by golden hour.", image: "/images/lawn-gathering.jpg" },
  { tag: "Poolside", meta: "Outdoors", title: "The swimming pool", line: "Slow afternoons, and a deck for the evening.", image: "/images/pool.jpg" },
  { tag: "Sunset view", meta: "Terrace", title: "The terrace machan", line: "Where the forest and the sunset meet.", image: "/images/terrace-machan.jpg" },
  { tag: "3 en-suite", meta: "Stay", title: "The bedrooms", line: "Rooms for the immediate family to stay over.", image: "/images/bedroom-loft.jpg" },
  { tag: "Courtyard", meta: "Grounds", title: "The courtyard", line: "A quiet tree-shaded corner of the estate.", image: "/images/courtyard-tree.jpg" },
];

export function Spaces() {
  return (
    <section id="estate" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionHeader eyebrow="The estate" title="Everything within the gate." />
            <p className="mt-5 max-w-xl font-sans text-[15px] leading-relaxed text-olive/70">
              Half an acre above a deep forest valley: a hall, a lawn, a pool, a machan and three
              bedrooms, all yours for the day.
            </p>
          </div>
          <Link
            href="/gallery/"
            className="inline-flex h-11 items-center gap-2 self-start rounded-full border border-line bg-white px-6 font-sans text-[13px] font-medium text-olive transition hover:border-olive md:self-auto"
          >
            View the gallery
            <ArrowUpRight className="size-4 text-gold" />
          </Link>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {spaces.map((s, i) => (
            <Reveal key={s.title} delay={(i % 2) * 0.08}>
              <article className="group">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[20px]">
                  <Image
                    src={asset(s.image)}
                    alt={`${s.title} at Aaroha`}
                    fill
                    sizes="(min-width: 768px) 600px, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 font-sans text-[11px] text-olive">
                    <span className="size-1.5 rounded-full bg-gold" />
                    {s.tag}
                  </span>
                </div>
                <p className="mt-5 font-sans text-[11px] uppercase tracking-[0.2em] text-olive/60">{s.meta}</p>
                <h3 className="mt-1 font-display text-[22px] text-olive">{s.title}</h3>
                <p className="mt-2 font-sans text-sm text-olive/70">{s.line}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
