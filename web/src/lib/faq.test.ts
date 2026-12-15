import { describe, expect, it } from "vitest";
import { faqs } from "@/lib/faq";

describe("faqs", () => {
  it("has 8 to 10 entries", () => {
    expect(faqs.length).toBeGreaterThanOrEqual(8);
    expect(faqs.length).toBeLessThanOrEqual(10);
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

  it("states the real facts: times, contact, six rooms, 2027", () => {
    const all = faqs.map((f) => `${f.q} ${f.a}`).join("\n");
    expect(all).toContain("2:00 PM");
    expect(all).toContain("11:00 AM");
    expect(all.includes("+91 97427 22000") || all.includes("WhatsApp")).toBe(true);
    expect(all.toLowerCase()).toContain("six");
    expect(all).toContain("2027");
  });
});
