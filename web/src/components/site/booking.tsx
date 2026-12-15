import { SectionHeader } from "@/components/site/section-header";
import { Reveal } from "@/components/site/reveal";
import { BookingForm } from "@/components/site/booking-form";
import { site } from "@/lib/site";

export function Booking() {
  return (
    <section id="book" className="bg-paper py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeader eyebrow="Reserve your stay" title="Find your dates" />
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-md text-base leading-relaxed text-ink-soft">
              Six suites across a brick-and-timber villa — book by the room, or
              take the whole retreat. Pick your arrival and departure, and
              we&apos;ll hold it for you.
            </p>
            <ul className="mt-6 flex flex-wrap gap-3 text-sm text-ink">
              <li className="rounded-full border border-line bg-cream px-4 py-2">
                Check-in from {site.checkIn}
              </li>
              <li className="rounded-full border border-line bg-cream px-4 py-2">
                Check-out by {site.checkOut}
              </li>
            </ul>
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          <div className="rounded-[20px] border border-line bg-cream p-6 md:p-8">
            <BookingForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
