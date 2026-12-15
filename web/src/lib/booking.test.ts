import { describe, expect, it } from "vitest";
import { buildBookingWhatsApp } from "@/lib/booking";

const PREFIX = "https://wa.me/919742722000?text=";

// Returns the decoded text; asserts there is exactly one query param.
function decode(link: string): string {
  expect(link.startsWith(PREFIX)).toBe(true);
  const raw = link.slice(PREFIX.length);
  // Encoded value must not contain raw param or fragment delimiters.
  expect(raw).not.toMatch(/[&?#=+ ]/);
  const url = new URL(link);
  expect([...url.searchParams.keys()]).toEqual(["text"]);
  expect(url.hash).toBe("");
  return decodeURIComponent(raw);
}

describe("buildBookingWhatsApp", () => {
  it("builds a wa.me link with a single text param", () => {
    const link = buildBookingWhatsApp({ format: "social", guests: 10 });
    const text = decode(link);
    expect(text).toContain("Aaroha");
  });

  it("encodes spaces as %20, never '+'", () => {
    const link = buildBookingWhatsApp({ format: "social", guests: 10 });
    expect(link).toContain("%20");
    expect(link).not.toContain("+");
  });

  it('8h social: "Format: 8-hour social" and a single date', () => {
    const text = decode(
      buildBookingWhatsApp({
        format: "social",
        date: new Date(2027, 2, 12),
        guests: 20,
      }),
    );
    expect(text).toContain("Format: 8-hour social");
    expect(text).not.toContain("24-hour stay");
    expect(text).toContain("Date: Fri, 12 Mar 2027");
    expect(text).not.toContain("→");
  });

  it('24h stay: "Format: 24-hour stay" and date → next day', () => {
    const text = decode(
      buildBookingWhatsApp({
        format: "stay",
        date: new Date(2027, 2, 12),
        guests: 20,
      }),
    );
    expect(text).toContain("Format: 24-hour stay");
    expect(text).toContain("Date: Fri, 12 Mar 2027 → Sat, 13 Mar 2027");
  });

  it("24h stay rolls over a month end", () => {
    const text = decode(
      buildBookingWhatsApp({ format: "stay", date: new Date(2027, 0, 31), guests: 5 }),
    );
    expect(text).toContain("Date: Sun, 31 Jan 2027 → Mon, 1 Feb 2027");
  });

  it("24h stay rolls over a leap-year February end", () => {
    const text = decode(
      buildBookingWhatsApp({ format: "stay", date: new Date(2028, 1, 28), guests: 5 }),
    );
    expect(text).toContain("Date: Mon, 28 Feb 2028 → Tue, 29 Feb 2028");
  });

  it("24h stay rolls over a year end", () => {
    const text = decode(
      buildBookingWhatsApp({ format: "stay", date: new Date(2026, 11, 31), guests: 5 }),
    );
    expect(text).toContain("Date: Thu, 31 Dec 2026 → Fri, 1 Jan 2027");
  });

  it('"Date: flexible" without a date, for both formats', () => {
    for (const format of ["social", "stay"] as const) {
      const text = decode(buildBookingWhatsApp({ format, guests: 10 }));
      expect(text).toContain("Date: flexible");
      expect(text).not.toContain("→");
    }
  });

  it("includes occasion, guests and preferred start lines", () => {
    const text = decode(
      buildBookingWhatsApp({
        format: "social",
        date: new Date(2027, 2, 12),
        occasion: "Wedding & engagement",
        guests: 42,
        time: "Evening",
      }),
    );
    const lines = text.split("\n");
    expect(lines).toContain("Occasion: Wedding & engagement");
    expect(lines).toContain("Guests: 42");
    expect(lines).toContain("Preferred start: Evening");
  });

  it("omits occasion and preferred start when absent or empty", () => {
    const text = decode(
      buildBookingWhatsApp({ format: "social", guests: 1, occasion: "", time: "" }),
    );
    expect(text).not.toContain("Occasion:");
    expect(text).not.toContain("Preferred start:");
    expect(text).toContain("Guests: 1");
  });

  it("guests at the 50 boundary is reported verbatim", () => {
    const text = decode(buildBookingWhatsApp({ format: "stay", guests: 50 }));
    expect(text).toContain("Guests: 50");
  });

  it("special characters cannot inject extra params or a fragment", () => {
    const evil = "x&text=evil?y=1#frag+plus %26";
    const link = buildBookingWhatsApp({
      format: "social",
      occasion: evil,
      time: evil,
      guests: 2,
    });
    const text = decode(link);
    expect(new URL(link).searchParams.get("text")).toBe(text);
    expect(text).toContain(`Occasion: ${evil}`);
    expect(text).toContain(`Preferred start: ${evil}`);
  });

  it("line order is format, date, occasion, guests, start", () => {
    const text = decode(
      buildBookingWhatsApp({
        format: "stay",
        date: new Date(2027, 2, 12),
        occasion: "Wellness",
        guests: 3,
        time: "Morning",
      }),
    );
    const idx = (s: string) => text.indexOf(s);
    expect(idx("Format:")).toBeLessThan(idx("Date:"));
    expect(idx("Date:")).toBeLessThan(idx("Occasion:"));
    expect(idx("Occasion:")).toBeLessThan(idx("Guests:"));
    expect(idx("Guests:")).toBeLessThan(idx("Preferred start:"));
  });
});
