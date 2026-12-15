import { describe, expect, it } from "vitest";
import { navLinks, site } from "@/lib/site";

const loose = site as unknown as Record<string, unknown>;

describe("site", () => {
  it('is named "Aaroha" with its tagline', () => {
    expect(site.name).toBe("Aaroha");
    expect(site.tagline).toBe("An ascent into togetherness");
  });

  it("is located in Anekal, Bengaluru", () => {
    expect(site.location).toBe("Anekal, Bengaluru");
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

  it("names the two booking formats", () => {
    expect(site.formats).toEqual({ social: "8-hour social", stay: "24-hour stay" });
  });

  it("holds 50 guests across 3 bedrooms", () => {
    expect(site.capacity).toBe(50);
    expect(site.bedrooms).toBe(3);
  });

  it("drops the old email / check-in / check-out keys", () => {
    expect(loose.email).toBeUndefined();
    expect(loose.checkIn).toBeUndefined();
    expect(loose.checkOut).toBeUndefined();
    expect("email" in site).toBe(false);
    expect("checkIn" in site).toBe(false);
    expect("checkOut" in site).toBe(false);
  });

  it("carries no Nakshatra text anywhere", () => {
    expect(JSON.stringify({ site, navLinks })).not.toMatch(/nakshatra/i);
  });

  it("points the WhatsApp social at wa.me with the number", () => {
    const wa = site.socials.find((s) => s.label === "WhatsApp");
    expect(wa).toBeDefined();
    expect(wa!.href.startsWith("https://wa.me/919742722000")).toBe(true);
    // must not continue with more digits (e.g. a typo'd longer number)
    expect(wa!.href).toMatch(/^https:\/\/wa\.me\/919742722000(\?|$)/);
  });
});

describe("navLinks", () => {
  it("lists exactly the five links in order with their hrefs", () => {
    expect(navLinks).toEqual([
      { label: "Experiences", href: "/#experiences" },
      { label: "Estate", href: "/#estate" },
      { label: "Gallery", href: "/gallery/" },
      { label: "Journal", href: "/blog/" },
      { label: "Contact", href: "/contact/" },
    ]);
  });

  it("has unique hrefs and labels", () => {
    expect(new Set(navLinks.map((l) => l.href)).size).toBe(navLinks.length);
    expect(new Set(navLinks.map((l) => l.label)).size).toBe(navLinks.length);
  });
});
