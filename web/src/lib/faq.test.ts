import { describe, expect, it } from "vitest";
import { faqs } from "@/lib/faq";

describe("faqs", () => {
  it("has exactly 13 entries (ADR-17)", () => {
    expect(faqs).toHaveLength(13);
  });

  it('every question ends with "?"', () => {
    for (const f of faqs) expect(f.q.trim().endsWith("?"), f.q).toBe(true);
  });

  it("every answer is non-empty and at most 400 characters", () => {
    for (const f of faqs) {
      expect(f.a.trim().length, f.q).toBeGreaterThan(0);
      expect(f.a.length, f.q).toBeLessThanOrEqual(400);
    }
  });

  it("questions are unique (case-insensitive)", () => {
    const qs = faqs.map((f) => f.q.trim().toLowerCase());
    expect(new Set(qs).size).toBe(qs.length);
  });

  it("states the real facts: formats, capacity, place, contact", () => {
    const all = faqs.map((f) => `${f.q} ${f.a}`).join("\n");
    expect(all).toContain("8-hour");
    expect(all).toContain("24-hour");
    expect(all).toContain("50");
    expect(all).toContain("Anekal");
    expect(all.includes("+91 97427 22000") || all.includes("WhatsApp")).toBe(true);
  });

  it('never mentions "Nakshatra" or the old retreat facts', () => {
    const all = faqs.map((f) => `${f.q} ${f.a}`).join("\n");
    expect(all).not.toMatch(/nakshatra/i);
    expect(all).not.toMatch(/nandi hills/i);
  });

  it("entries have exactly q and a string keys", () => {
    for (const f of faqs) {
      expect(Object.keys(f).sort()).toEqual(["a", "q"]);
      expect(typeof f.q).toBe("string");
      expect(typeof f.a).toBe("string");
    }
  });

});

describe("faqs: ADR-17 AEO entries", () => {
  const find = (re: RegExp) => faqs.find((f) => re.test(f.q));
  const PHONE = "+91 97427 22000";

  it('"How do I book Aaroha?" is the last entry', () => {
    expect(faqs[faqs.length - 1].q).toBe("How do I book Aaroha?");
    expect(faqs.filter((f) => f.q === "How do I book Aaroha?")).toHaveLength(1);
  });

  describe("pricing question", () => {
    const pricing = () => faqs.find((f) => f.q === "How much does it cost to book Aaroha?");

    it("exists", () => {
      expect(pricing()).toBeDefined();
    });

    it("has no digits other than the phone number and the 8-hour / 24-hour format names", () => {
      const a = pricing()!.a;
      const rest = [PHONE, "8-hour", "24-hour"].reduce((s, t) => s.split(t).join(""), a);
      expect(rest).not.toMatch(/\d/);
    });

    it('has no currency marker ("\u20b9", "Rs", "INR")', () => {
      const a = pricing()!.a;
      expect(a).not.toContain("\u20b9");
      expect(a).not.toMatch(/\bRs\.?\b/i);
      expect(a).not.toMatch(/\bINR\b/i);
      expect(a).not.toMatch(/\b(lakh|lac|thousand|rupee)/i);
    });

    it("explains the quote depends on format, date and guests, via WhatsApp", () => {
      const a = pricing()!.a;
      expect(a).toMatch(/format/i);
      expect(a).toMatch(/date/i);
      expect(a).toMatch(/guest/i);
      expect(a).toContain("WhatsApp");
    });
  });

  it("asks for a farmhouse or estate near Bangalore for 50 with an overnight stay", () => {
    const f = find(/near Bangalore.*50.*overnight/i);
    expect(f, "buyer-words: 50 + overnight").toBeDefined();
    expect(f!.q).toMatch(/farmhouse|estate/i);
    expect(f!.a).toContain("Aaroha");
  });

  it("asks where to host a small wedding or haldi near Bangalore", () => {
    const f = find(/small wedding or haldi near Bangalore/i);
    expect(f).toBeDefined();
    expect(f!.a).toContain("Aaroha");
  });

  it("asks where a team can do a one-day offsite near Bangalore, and the answer has no pool", () => {
    const f = find(/one-day offsite near Bangalore/i);
    expect(f).toBeDefined();
    expect(f!.a).toContain("Aaroha");
    expect(f!.a).not.toMatch(/pool/i);
  });

  it("the 4 ADR-17 answers (pricing + 3 buyer-words) each name Aaroha", () => {
    const qs = [
      /^How much does it cost to book Aaroha\?$/,
      /near Bangalore.*50.*overnight/i,
      /small wedding or haldi near Bangalore/i,
      /one-day offsite near Bangalore/i,
    ];
    for (const re of qs) {
      const f = find(re);
      expect(f, String(re)).toBeDefined();
      expect(f!.a, f!.q).toContain("Aaroha");
    }
  });

  it("the 3 buyer-words answers stay within 400 characters", () => {
    for (const re of [/near Bangalore.*50.*overnight/i, /small wedding or haldi near Bangalore/i, /one-day offsite near Bangalore/i]) {
      const f = find(re)!;
      expect(f.a.length, f.q).toBeLessThanOrEqual(400);
    }
  });

  it("the new answers invent no price and no email", () => {
    const all = faqs.map((f) => f.a).join("\n");
    expect(all).not.toContain("\u20b9");
    expect(all).not.toMatch(/@/);
  });
});
