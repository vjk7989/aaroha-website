"use client";

import { useState } from "react";
import { format } from "date-fns";
import type { DateRange } from "react-day-picker";
import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverAnchor,
  PopoverContent,
} from "@/components/ui/popover";
import { bookedMatchers } from "@/lib/availability";
import {
  buildBookingMailto,
  buildBookingWhatsApp,
  nightsBetween,
} from "@/lib/booking";

const MIN_GUESTS = 1;
const MAX_GUESTS = 12;

function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M12.04 2a9.9 9.9 0 0 0-8.4 15.1L2 22l5-1.6A9.9 9.9 0 1 0 12.04 2Zm5.8 14.1c-.25.7-1.4 1.3-1.95 1.35-.5.05-1.1.07-1.8-.12-.4-.13-.95-.3-1.6-.6-2.8-1.2-4.6-4-4.75-4.2-.13-.18-1.1-1.5-1.1-2.8 0-1.35.7-2 .95-2.3.25-.27.55-.33.73-.33h.52c.17 0 .4-.05.62.48.25.57.82 1.97.9 2.1.07.15.12.3.02.5-.1.17-.15.28-.3.45-.15.17-.3.37-.43.5-.15.15-.3.3-.13.6.17.3.75 1.25 1.6 2.02 1.1 1 2.05 1.3 2.35 1.45.3.15.47.12.65-.07.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.28.1 1.75.83 2.05.98.3.15.5.22.57.35.07.12.07.7-.18 1.4Z" />
    </svg>
  );
}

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

export function BookingForm() {
  const [open, setOpen] = useState(false);
  const [range, setRange] = useState<DateRange | undefined>();
  const [guests, setGuests] = useState(2);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const booked = bookedMatchers();

  const from = range?.from;
  const rawTo = range?.to;
  const nights = from && rawTo ? nightsBetween(from, rawTo) : 0;
  const to = nights >= 1 ? rawTo : undefined;
  const summary =
    from && to
      ? `${nights} ${nights === 1 ? "night" : "nights"} · ${guests} ${guests === 1 ? "guest" : "guests"}`
      : "Select your dates to see your stay";

  return (
    <div>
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
                  disabled={[{ before: today }, ...booked]}
                  excludeDisabled
                  modifiers={{ booked }}
                  modifiersClassNames={{ booked: "line-through opacity-40" }}
                  defaultMonth={from ?? today}
                />
              </PopoverContent>
            </Popover>
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-soft">
              <li className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full border border-line bg-paper" />
                Available
              </li>
              <li className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-ink/30" />
                Booked
              </li>
              <li className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-clay" />
                Selected
              </li>
            </ul>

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
              <a
                href={buildBookingWhatsApp({ from, to, guests })}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppGlyph className="size-4" />
                Request on WhatsApp
              </a>
            </Button>
            <a
              href={buildBookingMailto({ from, to, guests })}
              className="mt-4 block text-center text-sm text-ink-soft underline underline-offset-4 hover:text-clay"
            >
              Request by email
            </a>
    </div>
  );
}
