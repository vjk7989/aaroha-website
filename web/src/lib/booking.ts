import { format, differenceInCalendarDays } from "date-fns";
import { site } from "@/lib/site";

export function nightsBetween(from: Date, to: Date): number {
  return Math.max(0, differenceInCalendarDays(to, from));
}

export function buildBookingMailto({
  from,
  to,
  guests,
}: {
  from?: Date;
  to?: Date;
  guests: number;
}): string {
  const fmt = (d: Date) => format(d, "d MMM yyyy");
  const both = from && to;
  const datesLabel = both ? `${fmt(from)} – ${fmt(to)}` : "flexible dates";
  const lines = [
    `Check-in: ${from ? fmt(from) : "flexible"}`,
    `Check-out: ${to ? fmt(to) : "flexible"}`,
    ...(both ? [`Nights: ${nightsBetween(from, to)}`] : []),
    `Guests: ${guests}`,
    "",
    "Name:",
    "Phone:",
  ].join("\n");
  return `mailto:${site.email}?subject=${encodeURIComponent(
    `Booking request — ${datesLabel}`,
  )}&body=${encodeURIComponent(lines)}`;
}
