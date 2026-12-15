import { SectionHeader } from "@/components/site/section-header";
import { Reveal } from "@/components/site/reveal";

const quotes = [
  "Woke to hill mist, spent the night under the telescope. We didn't want to leave.",
  "The food alone is worth the drive — every meal felt like it was doing me good.",
  "Booked a room, ended up taking the whole villa for the family. Pure calm.",
];

export function Testimonials() {
  return (
    <section className="bg-paper py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeader
          eyebrow="Guest words"
          title="Rested, restored, returning"
          align="center"
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {quotes.map((q, i) => (
            <Reveal key={q} delay={i * 0.1}>
              <figure className="h-full rounded-[20px] bg-cream p-8">
                <div className="text-xl text-gold" aria-hidden="true">✦</div>
                <blockquote className="mt-4 font-serif text-2xl italic leading-snug text-ink">
                  “{q}”
                </blockquote>
                <figcaption className="mt-6 text-xs font-medium uppercase tracking-[0.2em] text-ink-soft">
                  [Guest name] · [City]
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
