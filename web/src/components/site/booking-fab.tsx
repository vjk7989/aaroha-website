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
          className="inline-flex h-14 items-center gap-2 rounded-full bg-gold px-6 text-olive shadow-lg transition hover:bg-gold/90"
        >
          <CalendarDays className="size-5" aria-hidden />
          <span className="text-sm font-medium">Book</span>
        </button>
      </SheetTrigger>
      <SheetContent side="right" className="w-full overflow-y-auto sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="font-display text-2xl uppercase tracking-[0.04em] text-olive">
            Plan your occasion
          </SheetTitle>
          <SheetDescription>
            An 8-hour social or a 24-hour stay. Booked dates are greyed out; we
            confirm on WhatsApp.
          </SheetDescription>
        </SheetHeader>
        <div className="space-y-6 px-4 pb-6">
          <div>
            <h3 className="text-xs font-medium uppercase tracking-[0.15em] text-gold">
              How booking works
            </h3>
            <ol className="mt-2 space-y-1 text-sm text-olive">
              {steps.map((s, i) => (
                <li key={s}>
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
