import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";

const css = readFileSync(path.resolve(__dirname, "globals.css"), "utf8");

const palette: Record<string, string> = {
  gold: "#d8a170",
  olive: "#1e272d",
  forest: "#1b2920",
  terracotta: "#d69e7b",
  cream: "#f8f3ec",
  kaala: "#0a0a0a",
};

describe("globals.css Aaroha palette", () => {
  it("declares tokens inside an @theme block", () => {
    expect(css).toMatch(/@theme[^{]*\{/);
  });

  for (const [name, hex] of Object.entries(palette)) {
    it(`registers --color-${name}: ${hex}`, () => {
      const re = new RegExp(`--color-${name}\\s*:\\s*${hex}\\s*;`, "i");
      expect(css).toMatch(re);
    });
  }

  // --color-ink returned in ADR-16 (Hallmark polish) as #0a0a0a; see hallmark-polish.test.ts
  it("declares --color-ink: #0a0a0a (ADR-16) but no --color-ink-* variants", () => {
    expect(css).toMatch(/--color-ink\s*:\s*#0a0a0a\s*;/i);
    expect(css).not.toMatch(/--color-ink-[\w-]+\s*:/i);
  });

  for (const old of ["clay", "sage", "paper"]) {
    it(`no longer declares the old --color-${old} token`, () => {
      // match the token itself and any suffixed variant (e.g. --color-ink-soft)
      expect(css).not.toMatch(new RegExp(`--color-${old}(-[\\w-]+)?\\s*:`, "i"));
    });
  }

  it("still defines the marquee keyframes", () => {
    expect(css).toMatch(/@keyframes\s+marquee\s*\{/);
  });
});
