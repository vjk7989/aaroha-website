import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { gallery } from "@/lib/gallery";

const publicDir = join(process.cwd(), "public");
// Strip any NEXT_PUBLIC_BASE_PATH prefix that asset() may have added.
const rel = (src: string) => src.slice(src.indexOf("/images/"));

describe("gallery data", () => {
  it("has exactly 21 items", () => {
    expect(gallery).toHaveLength(21);
  });

  it("points every src at an existing file in public/images", () => {
    for (const item of gallery) {
      expect(item.src).toContain("/images/");
      const file = join(publicDir, ...rel(item.src).split("/").filter(Boolean));
      expect(existsSync(file), `missing ${file}`).toBe(true);
    }
  });

  it("has unique srcs", () => {
    const srcs = gallery.map((g) => g.src);
    expect(new Set(srcs).size).toBe(srcs.length);
  });

  it("has non-empty, unique alt text", () => {
    const alts = gallery.map((g) => g.alt.trim());
    alts.forEach((a) => expect(a.length).toBeGreaterThan(0));
    expect(new Set(alts.map((a) => a.toLowerCase())).size).toBe(alts.length);
  });

  it("gives every caption, when present, non-empty text", () => {
    for (const g of gallery) {
      if (g.caption !== undefined) expect(g.caption.trim()).not.toBe("");
    }
  });

  it("excludes forest-leaves-dark and forest-floor-roots", () => {
    const srcs = gallery.map((g) => g.src).join("\n");
    expect(srcs).not.toContain("forest-leaves-dark");
    expect(srcs).not.toContain("forest-floor-roots");
  });

  it('never mentions "Nakshatra" in any field', () => {
    expect(JSON.stringify(gallery)).not.toMatch(/nakshat?ra/i);
  });

  it("uses only known span values", () => {
    for (const g of gallery) {
      if (g.span !== undefined) expect(["lg", "wide", "tall", "sm"]).toContain(g.span);
    }
  });
});
