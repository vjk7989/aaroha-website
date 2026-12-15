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
