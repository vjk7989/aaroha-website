import { describe, expect, it } from "vitest";
import { navLinks, site } from "@/lib/site";

describe("site", () => {
  it("exposes the contact email", () => {
    expect(site.email).toBe("stay@nakshatra.retreat");
  });

  it("exposes a non-empty phone string", () => {
    expect(typeof site.phone).toBe("string");
    expect(site.phone.trim().length).toBeGreaterThan(0);
  });

  it("has exactly two non-empty address lines", () => {
    expect(site.address).toHaveLength(2);
    for (const line of site.address) expect(line.trim().length).toBeGreaterThan(0);
  });

  it("lists Instagram and WhatsApp socials with hrefs", () => {
    expect(site.socials.map((s) => s.label)).toEqual(["Instagram", "WhatsApp"]);
    for (const s of site.socials) expect(typeof s.href).toBe("string");
  });

  it("exposes the real phone number", () => {
    expect(site.phone).toBe("+91 97427 22000");
  });

  it("exposes the WhatsApp number as 12 digits with country code 91", () => {
    expect(site.whatsapp).toBe("919742722000");
    expect(site.whatsapp).toMatch(/^91\d{10}$/);
  });

  it("keeps the WhatsApp number consistent with the phone number", () => {
    expect(site.phone.replace(/\D/g, "")).toBe(site.whatsapp);
  });

  it("exposes check-in and check-out times", () => {
    expect(site.checkIn).toBe("2:00 PM");
    expect(site.checkOut).toBe("11:00 AM");
  });

  it("points the WhatsApp social at wa.me with the number", () => {
    const wa = site.socials.find((s) => s.label === "WhatsApp");
    expect(wa).toBeDefined();
    expect(wa!.href.startsWith("https://wa.me/919742722000")).toBe(true);
    expect(wa!.href).not.toBe("#");
    // must not continue with more digits (e.g. a typo'd longer number)
    expect(wa!.href).toMatch(/^https:\/\/wa\.me\/919742722000(\?|$)/);
  });
});

describe("navLinks", () => {
  it("lists the five links in order with their hrefs", () => {
    expect(navLinks).toEqual([
      { label: "Retreat", href: "/#retreat" },
      { label: "Experiences", href: "/#experiences" },
      { label: "Gallery", href: "/gallery/" },
      { label: "Kitchen", href: "/#kitchen" },
      { label: "Contact", href: "/contact" },
    ]);
  });

  it("has unique hrefs", () => {
    expect(new Set(navLinks.map((l) => l.href)).size).toBe(navLinks.length);
  });
});
