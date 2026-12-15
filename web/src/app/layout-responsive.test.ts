import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";

// ADR-18: layout.tsx imports next/font, so it is checked as text, not rendered.
const src = readFileSync(path.resolve(__dirname, "layout.tsx"), "utf8");

function bodyClassName(): string[] {
  const m = src.match(/<body\s+className="([^"]*)"/);
  expect(m, "<body className=\"...\"> literal").not.toBeNull();
  return m![1].split(/\s+/).filter(Boolean);
}

describe("layout.tsx responsive shell (ADR-18)", () => {
  it("exports a viewport typed as Viewport", () => {
    expect(src).toMatch(/import\s+type\s+\{[^}]*\bViewport\b[^}]*\}\s+from\s+"next"/);
    expect(src).toMatch(/export\s+const\s+viewport\s*:\s*Viewport\s*=/);
  });

  it('sets viewportFit "cover" so env(safe-area-inset-*) is non-zero on iOS', () => {
    const m = src.match(/export\s+const\s+viewport[^=]*=\s*(\{[\s\S]*?\});/);
    expect(m).not.toBeNull();
    expect(m![1]).toMatch(/viewportFit\s*:\s*["']cover["']/);
  });

  it("pads the body for the tab bar plus the safe area below md", () => {
    expect(bodyClassName()).toContain("pb-[calc(4rem+env(safe-area-inset-bottom))]");
  });

  it("removes the bottom padding from md up", () => {
    expect(bodyClassName()).toContain("md:pb-0");
  });

  it("has exactly one unprefixed bottom-padding utility on the body", () => {
    const pb = bodyClassName().filter((c) => /^(pb|py|p)-/.test(c));
    expect(pb).toEqual(["pb-[calc(4rem+env(safe-area-inset-bottom))]"]);
  });

  it("still renders FloatingActions inside the body", () => {
    const body = src.slice(src.indexOf("<body"), src.indexOf("</body>"));
    expect(body).toContain("<FloatingActions />");
  });
});
