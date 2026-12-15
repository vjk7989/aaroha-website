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
});

describe("navLinks", () => {
  it("lists the five links in order with their hrefs", () => {
    expect(navLinks).toEqual([
      { label: "Retreat", href: "/#retreat" },
      { label: "Experiences", href: "/#experiences" },
      { label: "Kitchen", href: "/#kitchen" },
      { label: "Location", href: "/#location" },
      { label: "Contact", href: "/contact" },
    ]);
  });

  it("has unique hrefs", () => {
    expect(new Set(navLinks.map((l) => l.href)).size).toBe(navLinks.length);
  });
});
