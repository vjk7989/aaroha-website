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
    <section id="book" className="bg-white py-20 md:py-28">
      <div className="mx-auto grid max-w-[1240px] items-start gap-12 px-5 md:px-8 lg:grid-cols-2 lg:gap-20">
        <div className="lg:sticky lg:top-28">
          <SectionHeader title="Hold the estate for your day" />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-base leading-relaxed text-olive/70">
              An 8-hour social, or a 24-hour stay. Pick a date, tell us what
              you&apos;re marking, and we&apos;ll confirm on WhatsApp.
            </p>
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-2 sm:gap-3">
              {formats.map((f) => (
                <div key={f.n} className="rounded-[16px] border border-line bg-cream p-3 sm:p-4">
                  <dt className="whitespace-nowrap font-display text-[20px] text-olive sm:text-2xl">{f.n}</dt>
                  <dd className="mt-1 text-xs leading-snug text-olive/60">{f.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          <div className="rounded-[24px] border border-line bg-cream p-6 md:p-8">
            <BookingForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
