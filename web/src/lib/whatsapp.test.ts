import { describe, expect, it } from "vitest";
import { whatsappLink } from "@/lib/whatsapp";

const BASE = "https://wa.me/919742722000";

describe("whatsappLink", () => {
  describe("without text", () => {
    it("returns the bare link when called with no argument", () => {
      expect(whatsappLink()).toBe(BASE);
    });

    it("returns the bare link for undefined", () => {
      expect(whatsappLink(undefined)).toBe(BASE);
    });

    it("returns the bare link for an empty string", () => {
      expect(whatsappLink("")).toBe(BASE);
    });

    it.each([" ", "   ", "\n", "\t", " \n\t "])(
      "returns the bare link for whitespace-only %j",
      (ws) => {
        const link = whatsappLink(ws);
        expect(link).toBe(BASE);
        expect(link).not.toContain("?text=");
      },
    );
  });

  describe("with text", () => {
    it('appends "?text=" + encodeURIComponent(text)', () => {
      const text = "Hello there";
      expect(whatsappLink(text)).toBe(`${BASE}?text=${encodeURIComponent(text)}`);
    });

    it("works for a single character", () => {
      expect(whatsappLink("a")).toBe(`${BASE}?text=a`);
    });

    it('encodes spaces as %20, never "+"', () => {
      const link = whatsappLink("a b c");
      expect(link).toBe(`${BASE}?text=a%20b%20c`);
      expect(link).not.toContain("+");
    });

    it("encodes newlines as %0A", () => {
      const link = whatsappLink("line1\nline2");
      expect(link).toBe(`${BASE}?text=line1%0Aline2`);
    });

    it("keeps text with surrounding whitespace (only trims for the empty check)", () => {
      const link = whatsappLink("  hi  ");
      expect(link).toBe(`${BASE}?text=%20%20hi%20%20`);
    });

    it("encodes & ? # = so they cannot break the query", () => {
      const text = "a&b?c#d=e";
      const link = whatsappLink(text);
      const query = link.slice(`${BASE}?text=`.length);
      expect(query).not.toMatch(/[&?#=]/);
      expect(decodeURIComponent(query)).toBe(text);
    });

    it.each([
      ["emoji", "Hi 👋🌙✨"],
      ["Devanagari", "नमस्ते नक्षत्र"],
      ["mixed", "Rooms for 2 & 1 child? #stay = yes\nThanks 🙏 धन्यवाद"],
      ["literal plus and percent", "1+1 = 100%"],
      ["apostrophe and comma", "Hi Nakshatra, I'd like to know more about a stay."],
    ])("round-trips %s via decodeURIComponent", (_label, text) => {
      const link = whatsappLink(text);
      expect(link.startsWith(`${BASE}?text=`)).toBe(true);
      expect(decodeURIComponent(link.slice(`${BASE}?text=`.length))).toBe(text);
    });

    it.each([
      "plain",
      "a b",
      "line1\nline2",
      "a&b?c#d=e",
      "1+1 = 100%",
      "Hi 👋 नमस्ते",
    ])("URL.searchParams.get('text') equals the original for %j", (text) => {
      const url = new URL(whatsappLink(text));
      expect(url.searchParams.get("text")).toBe(text);
    });

    it.each(["plain", "a&b=c", "x?y#z", "k=v&k2=v2"])(
      "produces exactly one query param and no hash for %j",
      (text) => {
        const url = new URL(whatsappLink(text));
        expect([...url.searchParams.keys()]).toEqual(["text"]);
        expect(url.hash).toBe("");
        expect(url.origin + url.pathname).toBe(BASE);
      },
    );
  });
});
