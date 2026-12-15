import { SectionHeader } from "@/components/site/section-header";
import { Reveal } from "@/components/site/reveal";

const occasions = [
  "Birthdays & born-days",
  "Baby showers",
  "Anniversaries",
  "Achievements",
  "Corporate offsites",
  "Private & group socials",
  "Weddings & engagements",
];

const stats = [
  { value: "24 hrs", label: "Private estate stay" },
  { value: "8 hrs", label: "Day & evening social" },
  { value: "50", label: "Guests, seated in the hall" },
];

export function Invitation() {
  return (
    <section id="invitation" className="bg-olive py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeader dark eyebrow="The invitation" title="Whatever you're marking, ascend here." />
        <Reveal delay={0.1}>
          <p className="mt-6 max-w-2xl font-serif text-lg italic leading-relaxed text-white/80">
            A birthday or a born-day. A baby shower or an anniversary. An achievement, a wedding, a
            quiet family social, or fifty people who work together and want an evening that
            doesn&apos;t feel like work.
          </p>
          <ul className="mt-8 flex flex-wrap gap-3">
            {occasions.map((o) => (
              <li
                key={o}
                className="rounded-full border border-gold px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-gold"
              >
                {o}
              </li>
            ))}
          </ul>
          <dl className="mt-14 grid gap-8 border-t border-white/12 pt-10 sm:grid-cols-3">
            {stats.map((s) => (
              <div key={s.label}>
                <dd className="font-display text-4xl tracking-[0.04em] text-gold md:text-5xl">{s.value}</dd>
                <dt className="mt-2 text-[11px] uppercase tracking-[0.3em] text-white/70">{s.label}</dt>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
