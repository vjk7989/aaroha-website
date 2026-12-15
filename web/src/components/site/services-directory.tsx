import { SectionHeader } from "@/components/site/section-header";
import { Reveal } from "@/components/site/reveal";

const columns = [
  {
    title: "Decor",
    items: [
      "Floral canopies & mandaps at the lawn or fire altar",
      "Fairy-lit machan styling for evening events",
      "Thematic table settings — minimal, traditional or boho",
      "Monogram signage for welcome points & wayfinding",
    ],
  },
  {
    title: "Sound & lighting",
    items: [
      "Full PA system across hall and lawn",
      "Ambient lawn & tree uplighting for evening ambience",
      "DJ console & dance-floor lighting setup",
      "Ceremonial fire lighting for the altar",
    ],
  },
  {
    title: "Musicians & DJ",
    items: [
      "Live classical ensemble — veena, tabla, flute",
      "Folk percussion for sangeet & haldi",
      "Resident DJ for socials & receptions at the pool deck",
    ],
  },
];

export function ServicesDirectory() {
  return (
    <section className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader eyebrow="Service directory" title="Decor, sound & performance." />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {columns.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <div className="h-full rounded-[18px] border border-line bg-white p-7">
                <h3 className="font-display text-lg uppercase tracking-[0.1em] text-olive">
                  {c.title}
                </h3>
                <ul className="mt-5 space-y-3">
                  {c.items.map((it) => (
                    <li key={it} className="flex gap-3 font-sans text-sm leading-relaxed text-olive/80">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
