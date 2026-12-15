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

const steps = [
  "Choose a format & date",
  "Send on WhatsApp",
  "We confirm & plan the details",
];

export function BookingFab() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <button
          type="button"
          aria-label="Book a stay"
          className="inline-flex h-14 items-center gap-2 rounded-full bg-olive px-6 text-white shadow-lg ring-1 ring-white/20 transition hover:bg-olive/90"
        >
          <CalendarDays className="size-5 text-gold" aria-hidden />
          <span className="text-sm font-medium">Book</span>
        </button>
      </SheetTrigger>
      <SheetContent side="right" className="w-full overflow-y-auto bg-white sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="font-display text-2xl text-olive">
            Plan your occasion
          </SheetTitle>
          <SheetDescription>
            An 8-hour social or a 24-hour stay. Booked dates are greyed out; we
            confirm on WhatsApp.
          </SheetDescription>
        </SheetHeader>
        <div className="space-y-6 px-4 pb-6">
          <div>
            <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-olive/70">
              How booking works
            </h3>
            <ol className="mt-3 space-y-2 text-sm text-olive">
              {steps.map((s, i) => (
                <li key={s} className="rounded-xl border border-line bg-cream px-4 py-3">
                  <span className="mr-2 font-display tabular-nums text-gold">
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
