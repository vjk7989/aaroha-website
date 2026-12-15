import { addDays, format } from "date-fns";
import { whatsappLink } from "@/lib/whatsapp";

export type BookingFormat = "social" | "stay";

export function buildBookingWhatsApp({
  format: fmt,
  date,
  occasion,
  guests,
  time,
}: {
  format: BookingFormat;
  date?: Date;
  occasion?: string;
  guests: number;
  time?: string;
}): string {
  const day = (d: Date) => format(d, "EEE, d MMM yyyy");
  const dateText = !date
    ? "flexible"
    : fmt === "stay"
      ? `${day(date)} → ${day(addDays(date, 1))}`
      : day(date);
  const lines = [
    "Hi Aaroha, I'd like to plan an occasion at the estate.",
    `Format: ${fmt === "stay" ? "24-hour stay" : "8-hour social"}`,
    `Date: ${dateText}`,
    ...(occasion ? [`Occasion: ${occasion}`] : []),
    `Guests: ${guests}`,
    ...(time ? [`Preferred start: ${time}`] : []),
  ];
  return whatsappLink(lines.join("\n"));
}
