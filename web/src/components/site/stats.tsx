import { Reveal } from "@/components/site/reveal";

const stats = [
  { value: "6", label: "En-suite rooms" },
  { value: "G+1", label: "Roof deck & observatory" },
  { value: "40 min", label: "From BLR airport" },
  { value: "6", label: "Ways to switch off" },
];

export function Stats() {
  return (
    <section className="bg-ink py-20 text-cream md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <p className="max-w-2xl font-serif text-2xl italic text-cream/80 md:text-4xl">
            A boutique retreat, opening 2027 in the Nandi Hills.
          </p>
        </Reveal>
        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="border-t border-cream/20 pt-6">
              <div className="font-display text-5xl text-gold md:text-7xl">{s.value}</div>
              <div className="mt-3 text-sm uppercase tracking-[0.15em] text-cream/70">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
