import { asset } from "@/lib/asset";
import Image from "next/image";
import { SectionHeader } from "@/components/site/section-header";
import { Monogram } from "@/components/site/logo";
import { Reveal } from "@/components/site/reveal";

const stats = [
  { value: "0.5", label: "Acres of grounds" },
  { value: "22,000", label: "Square feet, built & open" },
  { value: "180°", label: "Forest & sunset facing" },
];

const photos = [
  { src: "/images/estate-garden-path.jpg", alt: "Garden path leading to the estate" },
  { src: "/images/estate-sunset.jpg", alt: "The estate at sunset" },
  { src: "/images/estate-evening.jpg", alt: "The estate in the evening light" },
];

export function Setting() {
  return (
    <section id="estate" className="relative overflow-hidden bg-terracotta py-24 md:py-32">
      <Monogram
        tone="olive"
        className="pointer-events-none absolute -right-24 -top-10 w-[420px] opacity-10"
      />
      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <SectionHeader eyebrow="The setting" title="22,000 sq.ft. above a forest." />
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-xl text-sm leading-relaxed text-olive/80">
                Spread across half an acre in Anekal, on the southern edge of Bengaluru, Aaroha sits at
                the point where the city&apos;s edge dissolves into a deep-scape forest. Every lawn,
                ledge and window is angled toward it, and toward the sunsets that follow.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <dl className="space-y-5">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-4xl tracking-[0.04em] text-olive">{s.value}</dd>
                  <div aria-hidden="true" className="mt-1 text-[11px] uppercase tracking-[0.3em] text-olive/70">
                    {s.label}
                  </div>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
        <Reveal delay={0.2}>
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {photos.map((p) => (
              <div key={p.src} className="rounded-[18px] border border-gold p-2">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[12px]">
                  <Image
                    src={asset(p.src)}
                    alt={p.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
