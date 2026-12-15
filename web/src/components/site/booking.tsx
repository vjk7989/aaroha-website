import { SectionHeader } from "@/components/site/section-header";
import { Reveal } from "@/components/site/reveal";
import { BookingForm } from "@/components/site/booking-form";

const formats = [
  { n: "8 HRS", label: "Day & evening social" },
  { n: "24 HRS", label: "Private estate stay" },
  { n: "50", label: "guests seated in the hall" },
];

export function Booking() {
  return (
    <section id="book" className="bg-olive py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeader
            dark
            eyebrow="Plan your occasion"
            title="Hold the estate for your day"
          />
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-md text-base leading-relaxed text-white/80">
              An 8-hour social, or a 24-hour stay. Pick a date, tell us what
              you&apos;re marking, and we&apos;ll confirm on WhatsApp.
            </p>
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-gold/40 pt-6">
              {formats.map((f) => (
                <div key={f.n}>
                  <dt className="font-display text-2xl tracking-[0.04em] text-gold">
                    {f.n}
                  </dt>
                  <dd className="mt-1 text-xs leading-snug text-white/70">
                    {f.label}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          <div className="rounded-[20px] border border-gold/30 bg-cream p-6 md:p-8">
            <BookingForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
