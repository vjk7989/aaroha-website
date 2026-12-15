import { asset } from "@/lib/asset";
import Image from "next/image";
import { SectionHeader } from "@/components/site/section-header";
import { Reveal } from "@/components/site/reveal";

const menu = [
  {
    label: "Morning fuel",
    title: "Detox smoothie bowls",
    text: "Fresh açaí, spirulina, chia, seasonal fruits & superfoods.",
    image: asset("/images/smoothie-bowl.jpg"),
    alt: "Detox smoothie bowl topped with fruit and seeds",
  },
  {
    label: "The thali",
    title: "Ayurvedic meals",
    text: "Turmeric rice, dal, steamed greens, ghee-roasted millet & spices.",
    image: asset("/images/ayurvedic-thali.jpg"),
    alt: "Ayurvedic thali with rice, dal and greens",
  },
  {
    label: "Garden plate",
    title: "Farm-to-table salads",
    text: "Organic greens, roasted nuts, cold-pressed dressings & edible flowers.",
    image: asset("/images/garden-salad.jpg"),
    alt: "Garden salad with organic greens and edible flowers",
  },
  {
    label: "Sip & restore",
    title: "Herbal teas & elixirs",
    text: "Ashwagandha latte, tulsi infusions, adaptogen tonics & golden milk.",
    image: asset("/images/herbal-tea.jpg"),
    alt: "Cup of herbal tea",
  },
];

const times = [
  { time: "6:30", label: "Morning elixir" },
  { time: "8:00", label: "Breakfast bowl" },
  { time: "12:30", label: "Ayurvedic lunch" },
  { time: "4:00", label: "Herbal tea" },
  { time: "7:00", label: "Light healing dinner" },
];

const classics = [
  { caption: "Dosa & chutney", image: asset("/images/dosa.jpg"), alt: "Dosa served with chutney" },
  { caption: "Idli & sambar", image: asset("/images/idli.jpg"), alt: "Idli served with sambar" },
  { caption: "Rice bowls", image: asset("/images/rice-bowls.jpg"), alt: "Bowls of rice" },
  { caption: "Filter coffee & vada", image: asset("/images/filter-coffee.jpg"), alt: "Filter coffee with vada" },
];

export function Kitchen() {
  return (
    <section id="kitchen" className="bg-paper py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeader
          eyebrow="Wellness kitchen"
          title="Nourishing body & soul"
          kicker="Wholesome, healing cuisine"
        />

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {menu.map((m, i) => (
            <Reveal key={m.title} delay={i * 0.08}>
              <div className="group">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[20px]">
                  <Image
                    src={m.image}
                    alt={m.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-5 text-xs font-medium uppercase tracking-[0.2em] text-clay">
                  {m.label}
                </div>
                <h3 className="mt-2 font-display text-2xl text-ink">{m.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{m.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16">
          <div className="rounded-[20px] border border-line bg-cream px-6 py-6 md:px-10">
            <div className="text-xs font-medium uppercase tracking-[0.2em] text-clay">
              Daily nourishment
            </div>
            <ul className="mt-4 flex flex-wrap gap-x-10 gap-y-4">
              {times.map((t) => (
                <li key={t.time} className="flex items-baseline gap-3">
                  <span className="font-display text-2xl font-bold text-ink">{t.time}</span>
                  <span className="text-sm text-ink-soft">{t.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="mt-16 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-clay">
          <span className="h-px w-6 bg-gold" />
          South Indian classics
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
          {classics.map((c, i) => (
            <Reveal key={c.caption} delay={i * 0.08}>
              <div className="group relative aspect-square overflow-hidden rounded-[20px]">
                <Image
                  src={c.image}
                  alt={c.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent px-5 pb-4 pt-12 font-display text-lg text-cream">
                  {c.caption}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
