import { site } from "@/lib/site";

export function whatsappLink(text?: string): string {
  const base = `https://wa.me/${site.whatsapp}`;
  return text && text.trim() ? `${base}?text=${encodeURIComponent(text)}` : base;
}
