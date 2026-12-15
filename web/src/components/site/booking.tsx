"use client";

import { useState } from "react";
import { format } from "date-fns";
import type { DateRange } from "react-day-picker";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverAnchor,
  PopoverContent,
} from "@/components/ui/popover";
import { SectionHeader } from "@/components/site/section-header";
import { Reveal } from "@/components/site/reveal";
import { buildBookingMailto, nightsBetween } from "@/lib/booking";

const MIN_GUESTS = 1;
const MAX_GUESTS = 12;

function DateButton({
  label,
  date,
  onClick,
}: {
  label: string;
  date?: Date;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-xl border border-line bg-paper px-4 py-3 text-left transition hover:border-clay"
    >
      <span className="block text-xs font-medium uppercase tracking-[0.15em] text-ink-soft">
        {label}
      </span>
      <span className="mt-1 block font-display text-lg text-ink">
        {date ? format(date, "EEE, d MMM") : "Select date"}
      </span>
    </button>
  );
}

export function Booking() {
  const [open, setOpen] = useState(false);
  const [range, setRange] = useState<DateRange | undefined>();
  const [guests, setGuests] = useState(2);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const from = range?.from;
  const rawTo = range?.to;
  const nights = from && rawTo ? nightsBetween(from, rawTo) : 0;
  const to = nights >= 1 ? rawTo : undefined;
  const summary =
    from && to
      ? `${nights} ${nights === 1 ? "night" : "nights"} · ${guests} ${guests === 1 ? "guest" : "guests"}`
      : "Select your dates to see your stay";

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
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          <div className="rounded-[20px] border border-line bg-cream p-6 md:p-8">
            <Popover open={open} onOpenChange={setOpen}>
              <PopoverAnchor asChild>
                <div className="grid grid-cols-2 gap-3">
                  <DateButton
                    label="Check-in"
                    date={from}
                    onClick={() => setOpen(true)}
                  />
                  <DateButton
                    label="Check-out"
                    date={to}
                    onClick={() => setOpen(true)}
                  />
                </div>
              </PopoverAnchor>
              <PopoverContent align="start" className="w-auto p-0">
                <Calendar
                  mode="range"
                  numberOfMonths={1}
                  min={1}
                  selected={range}
                  onSelect={(r) => {
                    setRange(r);
                    if (r?.from && r?.to && nightsBetween(r.from, r.to) >= 1)
                      setOpen(false);
                  }}
                  disabled={{ before: today }}
                  defaultMonth={from ?? today}
                />
              </PopoverContent>
            </Popover>

            <div className="mt-6 flex items-center justify-between rounded-xl border border-line bg-paper px-4 py-3">
              <span className="text-xs font-medium uppercase tracking-[0.15em] text-ink-soft">
                Guests
              </span>
              <div className="flex items-center gap-4">
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  className="rounded-full"
                  aria-label="Decrease guests"
                  disabled={guests <= MIN_GUESTS}
                  onClick={() => setGuests((g) => Math.max(MIN_GUESTS, g - 1))}
                >
                  <Minus className="size-4" />
                </Button>
                <span
                  className="w-6 text-center font-display text-xl tabular-nums text-ink"
                  aria-live="polite"
                >
                  {guests}
                </span>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  className="rounded-full"
                  aria-label="Increase guests"
                  disabled={guests >= MAX_GUESTS}
                  onClick={() => setGuests((g) => Math.min(MAX_GUESTS, g + 1))}
                >
                  <Plus className="size-4" />
                </Button>
              </div>
            </div>

            <p className="mt-6 font-serif text-xl italic text-ink">{summary}</p>
            <p className="mt-1 text-sm text-ink-soft">
              From ₹[•••] per night · whole-villa &amp; per-room rates
            </p>

            <Button
              asChild
              className="mt-6 h-11 w-full rounded-full bg-clay px-6 text-sm text-cream hover:bg-clay/90"
            >
              <a href={buildBookingMailto({ from, to, guests })}>
                Request to book
                <ArrowUpRight className="size-4" />
              </a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
