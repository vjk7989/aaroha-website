import { SectionHeader } from "@/components/site/section-header";
import { Reveal } from "@/components/site/reveal";

const items = [
  {
    label: "Voice",
    title: "Grounded",
    body: "Warm and unhurried. Speaks plainly about rest, nature and care.",
  },
  {
    label: "Feel",
    title: "Tactile luxe",
    body: "Brick, timber, brass and linen. Refined, but never cold or corporate.",
  },
  {
    label: "Promise",
    title: "Wholeness",
    body: "Balance of mind, body and soul — the reason guests come and return.",
  },
];

export function Essence() {
  return (
    <section className="bg-paper py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          align="center"
          eyebrow="Brand essence"
          title="Stillness, under a hill of stars."
        />
        <Reveal>
          <p className="mx-auto mt-8 max-w-2xl text-center text-base leading-relaxed text-ink-soft">
            Nakshatra is a boutique wellness retreat where earthy, tactile
            architecture meets restorative ritual. The brand is warm, grounded
            and quietly luxurious — nature-led, never clinical. Every
            touchpoint should feel calm, considered and human.
          </p>
        </Reveal>
        <div className="mt-16 grid gap-10 md:grid-cols-3">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.08}>
              <div className="border-t border-line pt-6">
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-sm tabular-nums text-clay">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-xs font-medium uppercase tracking-[0.2em] text-ink-soft">
                    {it.label}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-3xl text-ink">{it.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-ink-soft">
                  {it.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
