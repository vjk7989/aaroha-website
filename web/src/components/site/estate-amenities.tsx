import { asset } from "@/lib/asset";
import Image from "next/image";
import { BedDouble, Building2, Home, Sprout, Sunset, Waves } from "lucide-react";
import { SectionHeader } from "@/components/site/section-header";
import { Reveal } from "@/components/site/reveal";

const amenities = [
  { icon: Sprout, title: "Lush lawn", text: "Open-air ceremony & gathering space" },
  { icon: Building2, title: "Hall for 50", text: "With kitchenette & dining space" },
  { icon: Waves, title: "Swimming pool", text: "For soaking, socials & water rituals" },
  { icon: BedDouble, title: "3 bedrooms", text: "Each with an attached bath" },
  { icon: Sunset, title: "Terrace machan", text: "For sundowners & late nights" },
  { icon: Home, title: "Full estate", text: "8-hour or 24-hour bookings" },
];

const photos = [
  { src: "/images/lawn-gathering.jpg", alt: "Guests gathered on the lawn" },
  { src: "/images/hall-social.jpg", alt: "A social in the hall" },
  { src: "/images/pool.jpg", alt: "The swimming pool" },
  { src: "/images/bedroom-family.jpg", alt: "A family bedroom" },
];

export function EstateAmenities() {
  return (
    <section id="amenities" className="bg-kaala py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid items-start gap-14 lg:grid-cols-2">
          <div>
            <SectionHeader dark eyebrow="The estate" title="Everything within the gate." />
            <Reveal delay={0.1}>
              <ul className="mt-10 grid gap-8 sm:grid-cols-2">
                {amenities.map(({ icon: Icon, title, text }) => (
                  <li key={title} className="flex gap-4">
                    <Icon className="mt-1 size-5 shrink-0 text-gold" aria-hidden="true" />
                    <div>
                      <div className="font-display text-sm uppercase tracking-[0.08em] text-white">{title}</div>
                      <div className="mt-1 text-sm text-white/70">{text}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <div className="grid grid-cols-2 gap-4">
              {photos.map((p) => (
                <div key={p.src} className="relative aspect-square overflow-hidden rounded-[18px] border border-gold/60">
                  <Image
                    src={asset(p.src)}
                    alt={p.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </Reveal>
        </div>
        <Reveal>
          <p className="mx-auto mt-20 max-w-3xl text-center font-serif text-2xl italic leading-snug text-gold md:text-3xl">
            Come for the reason you&apos;re marking. Stay for what rises in you while you&apos;re here.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
