import { MapPin } from "lucide-react";
import { SectionHeader } from "@/components/site/section-header";
import { Reveal } from "@/components/site/reveal";

const routes = [
  { time: "~40 min", place: "BLR International Airport" },
  { time: "~30 min", place: "Nandi Hills viewpoint" },
  { time: "~35 min", place: "Skandagiri trek base" },
  { time: "~1.5 hr", place: "Central Bengaluru" },
];

export function Location() {
  return (
    <section id="location" className="bg-cream py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeader eyebrow="Getting here" title="Muddenahalli, Nandi Hills" />
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-md text-base leading-relaxed text-ink-soft">
              A quiet corner of Chikkaballapur district, wrapped in hills and
              orchards, yet an easy drive from the city and the airport.
            </p>
            <p className="mt-6 flex items-center gap-2 text-sm text-ink">
              <MapPin className="size-4 text-clay" aria-hidden />
              Muddenahalli, Chikkaballapur · Nandi Hills, Karnataka
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          <ul className="divide-y divide-line rounded-[20px] border border-line bg-paper">
            {routes.map((r) => (
              <li
                key={r.place}
                className="flex items-center justify-between gap-4 px-8 py-6"
              >
                <span className="font-display text-3xl text-clay">{r.time}</span>
                <span className="text-right text-base text-ink">{r.place}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
