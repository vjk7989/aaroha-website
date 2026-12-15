import { whatsappLink } from "@/lib/whatsapp";

export type Enquiry = {
  name: string;
  phone: string;
  occasion: string;
  date: string;
  guests: string;
  message: string;
};

export function validateEnquiry(
  v: Enquiry,
): Partial<Record<"name" | "message", string>> {
  const errors: Partial<Record<"name" | "message", string>> = {};
  if (!v.name.trim()) errors.name = "Please tell us your name";
  if (!v.message.trim()) errors.message = "Please add a short message";
  return errors;
}

export function buildEnquiryWhatsApp(v: Enquiry): string {
  const opt = (label: string, value: string) =>
    value.trim() ? [`${label}: ${value.trim()}`] : [];
  const lines = [
    "Hi Aaroha, I'd like to plan an occasion at the estate.",
    `Name: ${v.name.trim()}`,
    ...opt("Phone", v.phone),
    ...opt("Occasion", v.occasion),
    ...opt("Date", v.date),
    ...opt("Guests", v.guests),
    "",
    v.message.trim(),
  ];
  return whatsappLink(lines.join("\n"));
}
