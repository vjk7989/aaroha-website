import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/site/section-header";
import { Reveal } from "@/components/site/reveal";

const items = [
  {
    tag: "Nature",
    title: "Hill & trail",
    body: "Skandagiri sunrise-trek point, guided nature walks, and the community parks & gardens at the foot of Nandi Hills.",
  },
  {
    tag: "Rejuvenation",
    title: "Mini spa",
    body: "Steam bath, massage suite and a tea & therapy-drink bar, with on-demand therapists at your door.",
  },
  {
    tag: "Meditation",
    title: "Stillness & sky",
    body: "Hill-view mindful spaces, a garden gazebo, and a rooftop stargazing deck with a telescope.",
  },
  {
    tag: "Revitals",
    title: "Mind & body",
    body: "Ice bath, sound and music therapy, art, cooking sessions and a pool — for a genuine reset.",
  },
  {
    tag: "Community",
    title: "Clubhouse",
    body: "A shared lounge with indoor games, a library nook and co-working, plus a bonfire deck and event lawn.",
  },
  {
    tag: "Nourishment",
    title: "Healing kitchen",
    body: "A wellness-nutritionist menu of Ayurvedic meals, detox bowls, farm-to-table plates and South Indian classics.",
  },
];

export function Experiences() {
  return (
    <section id="experiences" className="bg-paper py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow="The experience"
            title="Your journey to inner peace"
            kicker="Six ways to switch off"
          />
          <Reveal>
            <Button asChild className="h-11 rounded-full px-6 text-sm">
              <Link href="/#book">
                Plan your stay
                <ArrowUpRight className="size-4" />
              </Link>
            </Button>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={(i % 3) * 0.08}>
              <article className="h-full rounded-[20px] border border-line bg-cream p-8 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm tabular-nums text-clay">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="rounded-full bg-sage/15 px-3 py-1 text-xs font-medium uppercase tracking-[0.12em] text-sage">
                    {it.tag}
                  </span>
                </div>
                <h3 className="mt-8 font-display text-2xl text-ink">{it.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-ink-soft">
                  {it.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
