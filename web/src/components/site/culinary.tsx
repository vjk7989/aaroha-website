import Image from "next/image";
import { Reveal } from "@/components/site/reveal";
import { asset } from "@/lib/asset";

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
    <section id="culinary" className="bg-white py-6 md:py-10">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="relative flex min-h-[560px] flex-col justify-end gap-8 overflow-hidden rounded-[24px] p-6 md:flex-row md:items-end md:justify-between md:p-12">
          <Image
            src={asset("/images/hall-social.jpg")}
            alt="A social gathering in the hall at Aaroha"
            fill
            sizes="(min-width: 1240px) 1240px, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/25" />
          <Reveal className="relative max-w-md">
            <div className="flex items-center gap-3 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-white/80">
              <span className="size-1.5 rounded-full bg-gold" />
              Culinary
            </div>
            <h2 className="mt-5 font-display text-4xl leading-[1.05] tracking-[-0.01em] text-white md:text-[56px]">
              South &amp; North.
            </h2>
            <p className="mt-4 font-sans text-[15px] leading-relaxed text-white/80">
              Served live, family-style or plated.
            </p>
            <p className="mt-6 max-w-sm font-sans text-xs leading-relaxed text-white/65">
              The kitchenette is open to family cooking on private stays. Dietary customisation, live
              counters and tasting menus are arranged case by case, based on your guest count and
              occasion.
            </p>
          </Reveal>
          <div className="relative grid gap-4 sm:grid-cols-2 md:max-w-xl">
            {menus.map((m, i) => (
              <Reveal key={m.title} delay={i * 0.08}>
                <article className="h-full rounded-2xl border border-white/30 bg-white/10 p-5 backdrop-blur-md">
                  <span className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-gold">
                    {m.tag}
                  </span>
                  <h3 className="mt-2 font-serif text-lg italic text-white">{m.title}</h3>
                  <ul className="mt-4 space-y-2">
                    {m.items.map((it) => (
                      <li key={it} className="flex gap-2 font-sans text-[13px] leading-relaxed text-white/85">
                        <span className="mt-2 size-1 shrink-0 rounded-full bg-gold" />
                        {it}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
