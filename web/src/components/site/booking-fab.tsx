"use client";

import { CalendarDays } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { BookingForm } from "@/components/site/booking-form";
import { site } from "@/lib/site";

const steps = [
  "Pick dates & guests",
  "Send on WhatsApp",
  "We confirm availability & rates",
];

export function BookingFab() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <button
          type="button"
          aria-label="Book a stay"
          className="inline-flex h-14 items-center gap-2 rounded-full bg-clay px-6 text-cream shadow-lg transition hover:bg-clay/90"
        >
          <CalendarDays className="size-5" aria-hidden />
          <span className="text-sm font-medium">Book</span>
        </button>
      </SheetTrigger>
      <SheetContent side="right" className="w-full overflow-y-auto sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="font-display text-2xl text-ink">
            Plan your stay
          </SheetTitle>
          <SheetDescription>
            Request any future date — booked dates are greyed out. We confirm on
            WhatsApp within one working day.
          </SheetDescription>
        </SheetHeader>
        <div className="space-y-6 px-4 pb-6">
          <div>
            <h3 className="text-xs font-medium uppercase tracking-[0.15em] text-clay">
              Timings
            </h3>
            <p className="mt-2 text-sm text-ink">
              Check-in from {site.checkIn} · Check-out by {site.checkOut}
            </p>
            <p className="text-sm text-ink-soft">
              Early check-in / late check-out on request
            </p>
          </div>
          <div>
            <h3 className="text-xs font-medium uppercase tracking-[0.15em] text-clay">
              How booking works
            </h3>
            <ol className="mt-2 space-y-1 text-sm text-ink">
              {steps.map((s, i) => (
                <li key={s}>
                  <span className="mr-2 font-display tabular-nums text-clay">
                    {i + 1}
                  </span>
                  {s}
                </li>
              ))}
            </ol>
          </div>
          <BookingForm />
        </div>
      </SheetContent>
    </Sheet>
  );
}
