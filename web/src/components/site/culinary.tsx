import { SectionHeader } from "@/components/site/section-header";
import { Reveal } from "@/components/site/reveal";

const menus = [
  {
    tag: "South",
    title: "From the Coast Inward",
    items: [
      "Filter coffee bar, brewed fresh through the day",
      "Banana-leaf sadya-style spread for larger gatherings",
      "Live dosa & idli counters",
      "Chettinad & Malabar specialties",
    ],
  },
  {
    tag: "North",
    title: "From the Tandoor Up",
    items: [
      "Live tandoor grill station",
      "Awadhi & Punjabi thals",
      "Street-style chaat counters",
      "Kulfi & phirni for dessert",
    ],
  },
];

export function Culinary() {
  return (
    <section id="culinary" className="bg-terracotta py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader eyebrow="Culinary" title="South & North." />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {menus.map((m, i) => (
            <Reveal key={m.title} delay={i * 0.08}>
              <article className="h-full rounded-[18px] bg-cream p-8">
                <span className="font-sans text-[11px] font-medium uppercase tracking-[0.3em] text-gold">
                  {m.tag}
                </span>
                <h3 className="mt-3 font-serif text-2xl italic text-olive">{m.title}</h3>
                <ul className="mt-6 space-y-3">
                  {m.items.map((it) => (
                    <li key={it} className="flex gap-3 font-sans text-sm leading-relaxed text-olive/80">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" />
                      {it}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="mt-8 max-w-3xl font-serif text-base italic text-olive/85">
            The kitchenette is open to family cooking on private stays. Dietary customisation, live
            counters and tasting menus are arranged case by case, based on your guest count and
            occasion.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
