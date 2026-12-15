import { asset } from "@/lib/asset";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/reveal";
import { SectionHeader } from "@/components/site/section-header";

const spaces = [
  {
    src: asset("/images/space-living.jpg"),
    alt: "Open living and dining area with exposed brick and timber",
    tag: "Block A",
    title: "Open living & dining",
    blurb: "Exposed brick, reclaimed timber and light that moves through the day.",
  },
  {
    src: asset("/images/space-suite.jpg"),
    alt: "Master suite with a private terrace",
    tag: "Block B",
    title: "Master suite",
    blurb: "A quiet retreat with its own terrace and a view of the hills.",
  },
  {
    src: asset("/images/space-conservatory.jpg"),
    alt: "Glass conservatory on the rooftop",
    tag: "Rooftop",
    title: "Glass conservatory",
    blurb: "A glasshouse above the treeline for morning stillness and night skies.",
  },
  {
    src: asset("/images/space-atrium.jpg"),
    alt: "Central atrium with jali screens and garden",
    tag: "Jali & garden",
    title: "Central atrium",
    blurb: "A jali-screened garden courtyard at the heart of the home.",
  },
];

export function Spaces() {
  return (
    <section id="spaces" className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeader eyebrow="The spaces" title="Brick, timber & open sky" />
          <Reveal delay={0.08}>
            <Button asChild className="group h-11 rounded-full bg-clay px-6 text-sm text-cream hover:bg-clay/90">
              <Link href="/#book">
                Book a stay
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </Button>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {spaces.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <article className="group overflow-hidden rounded-[20px] border border-line bg-cream">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={s.src}
                    alt={s.alt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-6 md:p-8">
                  <span className="inline-block rounded-full bg-sage px-3 py-1 text-xs font-medium uppercase tracking-[0.15em] text-cream">
                    {s.tag}
                  </span>
                  <h3 className="mt-4 font-display text-2xl text-ink md:text-3xl">{s.title}</h3>
                  <p className="mt-2 text-ink-soft">{s.blurb}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
