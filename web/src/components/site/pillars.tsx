import { Reveal } from "@/components/site/reveal";

const pillars = [
  { n: "01", name: "Mind", word: "Clarity" },
  { n: "02", name: "Body", word: "Vitality" },
  { n: "03", name: "Soul", word: "Spirit" },
];

export function Pillars() {
  return (
    <section className="bg-paper py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-3 md:gap-8">
        {pillars.map((p, i) => (
          <Reveal key={p.n} delay={i * 0.08} className="border-t border-line pt-6">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-clay">{p.n}</span>
            <h3 className="mt-4 font-display text-3xl text-ink md:text-4xl">{p.name}</h3>
            <p className="mt-2 font-serif text-xl italic text-ink-soft md:text-2xl">{p.word}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
