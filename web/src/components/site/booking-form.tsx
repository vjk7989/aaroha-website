"use client";

import { useState } from "react";
import { addDays, format } from "date-fns";
import { CalendarDays, Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { bookedMatchers, isBooked } from "@/lib/availability";
import { buildBookingWhatsApp, type BookingFormat } from "@/lib/booking";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const MIN_GUESTS = 1;
const MAX_GUESTS = site.capacity;

const occasions = [
  "Celebration",
  "Wedding & engagement",
  "Corporate offsite",
  "Wellness",
  "Something else",
];
const times = ["Morning", "Midday", "Afternoon", "Evening"];

function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M12.04 2a9.9 9.9 0 0 0-8.4 15.1L2 22l5-1.6A9.9 9.9 0 1 0 12.04 2Zm5.8 14.1c-.25.7-1.4 1.3-1.95 1.35-.5.05-1.1.07-1.8-.12-.4-.13-.95-.3-1.6-.6-2.8-1.2-4.6-4-4.75-4.2-.13-.18-1.1-1.5-1.1-2.8 0-1.35.7-2 .95-2.3.25-.27.55-.33.73-.33h.52c.17 0 .4-.05.62.48.25.57.82 1.97.9 2.1.07.15.12.3.02.5-.1.17-.15.28-.3.45-.15.17-.3.37-.43.5-.15.15-.3.3-.13.6.17.3.75 1.25 1.6 2.02 1.1 1 2.05 1.3 2.35 1.45.3.15.47.12.65-.07.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.28.1 1.75.83 2.05.98.3.15.5.22.57.35.07.12.07.7-.18 1.4Z" />
    </svg>
  );
}

const fieldLabel =
  "block text-[11px] font-medium uppercase tracking-[0.2em] text-olive/70";
const selectClass =
  "mt-2 h-11 w-full rounded-xl border border-line bg-white px-4 text-sm text-olive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold";

export function BookingForm() {
  const [open, setOpen] = useState(false);
  const [fmt, setFmt] = useState<BookingFormat>("social");
  const [date, setDate] = useState<Date | undefined>();
  const [occasion, setOccasion] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState(10);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const booked = bookedMatchers();

  const changeFormat = (next: BookingFormat) => {
    setFmt(next);
    if (next === "stay" && date && isBooked(addDays(date, 1))) setDate(undefined);
  };

  const dateLabel = !date
    ? "Select a date"
    : fmt === "stay"
      ? `${format(date, "EEE, d MMM")} \u2192 ${format(addDays(date, 1), "EEE, d MMM")}`
      : format(date, "EEE, d MMM yyyy");

  const disabled = [
    { before: today },
    ...booked,
    ...(fmt === "stay"
      ? [(d: Date) => isBooked(addDays(d, 1))]
      : []),
  ];

  const summary = `${fmt === "stay" ? site.formats.stay : site.formats.social} \u00b7 ${
    date ? dateLabel : "date flexible"
  } \u00b7 ${guests} ${guests === 1 ? "guest" : "guests"}`;

  return (
    <div className="space-y-6">
      <div>
        <span className={fieldLabel}>Format</span>
        <div
          role="group"
          aria-label="Format"
          className="mt-2 grid grid-cols-2 gap-1 rounded-full border border-line bg-white p-1"
        >
          {(["social", "stay"] as const).map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={fmt === f}
              onClick={() => changeFormat(f)}
              className={cn(
                "h-10 rounded-full px-3 text-sm transition",
                fmt === f
                  ? "bg-olive text-cream"
                  : "text-olive/70 hover:text-olive",
              )}
            >
              {site.formats[f]}
            </button>
          ))}
        </div>
      </div>

      <div>
        <span className={fieldLabel}>Date</span>
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <button
              type="button"
              className="mt-2 flex h-11 w-full items-center justify-between rounded-xl border border-line bg-white px-4 text-left text-sm text-olive transition hover:border-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <span>{dateLabel}</span>
              <CalendarDays className="size-4 text-gold" aria-hidden />
            </button>
          </PopoverTrigger>
          <PopoverContent align="start" className="w-auto p-0">
            <Calendar
              mode="single"
              selected={date}
              onSelect={(d) => {
                setDate(d);
                if (d) setOpen(false);
              }}
              disabled={disabled}
              modifiers={{ booked }}
              modifiersClassNames={{ booked: "line-through opacity-40" }}
              defaultMonth={date ?? today}
            />
          </PopoverContent>
        </Popover>
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-olive/70">
          <li className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full border border-line bg-white" />
            Available
          </li>
          <li className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-olive/30" />
            Booked
          </li>
          <li className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-gold" />
            Selected
          </li>
        </ul>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="occasion" className={fieldLabel}>
            Occasion
          </label>
          <select
            id="occasion"
            value={occasion}
            onChange={(e) => setOccasion(e.target.value)}
            className={selectClass}
          >
            <option value="">Choose one</option>
            {occasions.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="start-time" className={fieldLabel}>
            Preferred start
          </label>
          <select
            id="start-time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className={selectClass}
          >
            <option value="">Any time</option>
            {times.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between rounded-xl border border-line bg-white px-4 py-3">
          <span className={fieldLabel}>Guests</span>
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
              className="w-8 text-center font-display text-xl tabular-nums text-olive"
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
        <p className="mt-2 text-xs text-olive/70">
          More than {MAX_GUESTS}? Message us &mdash; we&apos;ll plan it with you.
        </p>
      </div>

      <p className="font-serif text-lg italic text-olive">{summary}</p>

      <Button
        asChild
        className="h-12 w-full rounded-full bg-olive px-6 text-[13px] font-medium text-white hover:bg-olive/90"
      >
        <a
          href={buildBookingWhatsApp({
            format: fmt,
            date,
            occasion: occasion || undefined,
            guests,
            time: time || undefined,
          })}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppGlyph className="size-4 text-gold" />
          Request on WhatsApp
        </a>
      </Button>
    </div>
  );
}
