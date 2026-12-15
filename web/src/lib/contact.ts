import { site } from "@/lib/site";

export type Enquiry = {
  name: string;
  email: string;
  phone: string;
  dates: string;
  message: string;
};

export function validateEnquiry(
  v: Enquiry,
): Partial<Record<"name" | "email" | "message", string>> {
  const errors: Partial<Record<"name" | "email" | "message", string>> = {};
  if (!v.name.trim()) errors.name = "Please tell us your name";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim()))
    errors.email = "Please enter a valid email";
  if (!v.message.trim()) errors.message = "Please add a short message";
  return errors;
}

export function buildEnquiryMailto(v: Enquiry): string {
  const phone = v.phone.trim();
  const dates = v.dates.trim();
  const lines = [
    `Name: ${v.name.trim()}`,
    `Email: ${v.email.trim()}`,
    ...(phone ? [`Phone: ${phone}`] : []),
    ...(dates ? [`Dates: ${dates}`] : []),
    "",
    v.message.trim(),
  ];
  const subject = encodeURIComponent(`Stay enquiry — ${v.name.trim()}`);
  const body = encodeURIComponent(lines.join("\n"));
  return `mailto:${site.email}?subject=${subject}&body=${body}`;
}
