import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";

const css = readFileSync(path.resolve(__dirname, "globals.css"), "utf8");

const palette: Record<string, string> = {
  clay: "#a4502e",
  ink: "#231e19",
  gold: "#c2974a",
  sage: "#6e7553",
  paper: "#ede6d8",
  cream: "#f1e7d4",
  line: "#d8cebb",
};

describe("globals.css palette", () => {
  it("declares tokens inside an @theme block", () => {
    expect(css).toMatch(/@theme[^{]*\{/);
  });

  for (const [name, hex] of Object.entries(palette)) {
    it(`registers --color-${name}: ${hex}`, () => {
      const re = new RegExp(`--color-${name}\\s*:\\s*${hex}\\s*;`, "i");
      expect(css).toMatch(re);
    });
  }
});
