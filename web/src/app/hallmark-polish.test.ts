import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

// ADR-16 (Hallmark polish): static checks over src/**/*.tsx (no tests) and globals.css.

const SRC = path.resolve(__dirname, "..");
const css = readFileSync(path.resolve(__dirname, "globals.css"), "utf8");

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

/** Repo-relative path with forward slashes, so the rules hold on Windows and POSIX. */
const rel = (abs: string) => path.relative(SRC, abs).split(path.sep).join("/");

const tsxFiles = walk(SRC)
  .filter((f) => f.endsWith(".tsx") && !/\.test\./.test(f))
  .map((f) => ({ file: rel(f), src: readFileSync(f, "utf8") }));

const lineOf = (src: string, index: number) => src.slice(0, index).split("\n").length;

/** Every string literal ("", '', ``) in a source file, with its line. */
function literals(src: string): { text: string; line: number }[] {
  const out: { text: string; line: number }[] = [];
  const re = /"((?:[^"\\\n]|\\.)*)"|'((?:[^'\\\n]|\\.)*)'|`((?:[^`\\]|\\.)*)`/g;
  for (const m of src.matchAll(re)) {
    out.push({ text: m[1] ?? m[2] ?? m[3] ?? "", line: lineOf(src, m.index!) });
  }
  return out;
}

/** The argument text of every cn(...) call, so classes split across literals are seen together. */
function cnCalls(src: string): { text: string; line: number }[] {
  const out: { text: string; line: number }[] = [];
  const re = /\bcn\(/g;
  for (const m of src.matchAll(re)) {
    let depth = 1;
    let i = m.index! + m[0].length;
    const start = i;
    while (i < src.length && depth > 0) {
      if (src[i] === "(") depth++;
      else if (src[i] === ")") depth--;
      i++;
    }
    out.push({ text: src.slice(start, i - 1), line: lineOf(src, m.index!) });
  }
  return out;
}

const classChunks = (src: string) => [...literals(src), ...cnCalls(src)];

/** True if the chunk sets a text size of 15px or less (text-xs, text-sm, text-[<=15px]). */
function hasSmallText(chunk: string): boolean {
  if (/(^|[\s:"'`])text-(xs|sm)\b/.test(chunk)) return true;
  for (const m of chunk.matchAll(/(^|[\s:"'`])text-\[(\d+(?:\.\d+)?)px\]/g)) {
    if (Number(m[2]) <= 15) return true;
  }
  return false;
}

// --- colour maths (WCAG 2.x relative luminance) ---
function luminance(hex: string): number {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? [...h].map((c) => c + c).join("") : h;
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16) / 255);
  const lin = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}
function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
function token(name: string): string | undefined {
  return css.match(new RegExp(`--color-${name}\\s*:\\s*(#[0-9a-fA-F]{3,8})\\s*;`))?.[1];
}

describe("hallmark-polish: scan sanity", () => {
  it("finds the site's tsx files (the scan is not vacuous)", () => {
    const names = tsxFiles.map((f) => f.file);
    expect(names.length).toBeGreaterThan(20);
    expect(names).toContain("components/site/nav.tsx");
    expect(names).toContain("components/site/hero.tsx");
    expect(names.some((n) => n.includes(".test."))).toBe(false);
  });

  it("measures text sizes on both sides of the 15px limit", () => {
    expect(hasSmallText("text-[15px] uppercase")).toBe(true);
    expect(hasSmallText("text-[16px] uppercase")).toBe(false);
    expect(hasSmallText("text-xs")).toBe(true);
    expect(hasSmallText("md:text-sm")).toBe(true);
    expect(hasSmallText("text-base text-gold-ink")).toBe(false);
    expect(hasSmallText("")).toBe(false);
  });

  it("computes contrast like WCAG (black on white is 21:1, same colour is 1:1)", () => {
    expect(contrast("#000000", "#ffffff")).toBeCloseTo(21, 5);
    expect(contrast("#fffdfa", "#fffdfa")).toBeCloseTo(1, 5);
    expect(contrast("#fff", "#000")).toBeCloseTo(21, 5);
  });
});

describe("hallmark-polish: globals.css", () => {
  it("line 1 opens the Hallmark check stamp, and the stamp names build and depth", () => {
    const lines = css.split(/\r?\n/);
    expect(lines[0].startsWith("/* Hallmark · checked:")).toBe(true);
    const stamp = css.slice(0, css.indexOf("*/") + 2);
    expect(stamp).toContain("built: the project · redesign: polish");
    // the stamp comes before any rule or import
    expect(css.indexOf("@import")).toBeGreaterThan(stamp.length - 1);
  });

  it.each(["html", "body"])("sets overflow-x: clip on %s", (sel) => {
    const rules = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].filter((m) =>
      m[1].split(",").map((s) => s.trim()).includes(sel),
    );
    expect(rules.some((m) => /overflow-x\s*:\s*clip\s*;/.test(m[2]))).toBe(true);
  });

  it("styles ::selection, scrollbar-color and a :focus-visible outline", () => {
    expect(css).toMatch(/::selection\s*\{[^}]*background\s*:/);
    expect(css).toMatch(/scrollbar-color\s*:\s*[^;]+;/);
    expect(css).toMatch(/:focus-visible\s*\{[^}]*outline\s*:\s*\d+px\s+solid\s+[^;]+;/);
  });

  it("has a prefers-reduced-motion: reduce block that stops animation and transition globally", () => {
    const blocks = [...css.matchAll(/@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{([\s\S]*?)\n\}/g)];
    expect(blocks.length).toBeGreaterThanOrEqual(1);
    const global = blocks.find((b) => /(^|\n)\s*\*\s*,?/.test(b[1]));
    expect(global, "a block targeting *").toBeDefined();
    expect(global![1]).toMatch(/animation-duration\s*:/);
    expect(global![1]).toMatch(/transition-duration\s*:/);
  });

  it("declares --color-white #fffdfa (warm, not pure white)", () => {
    expect(token("white")?.toLowerCase()).toBe("#fffdfa");
    expect(css).not.toMatch(/--color-white\s*:\s*#fff(fff)?\s*;/i);
  });

  it("declares --color-ink, --color-whatsapp and --color-gold-ink tokens", () => {
    expect(token("ink")).toBeDefined();
    expect(token("whatsapp")).toBeDefined();
    expect(token("gold-ink")?.toLowerCase()).toBe("#8a5a2b");
  });

  it("has no transition: all", () => {
    expect(css).not.toMatch(/transition\s*:\s*all\b/);
    expect(css).not.toMatch(/transition-all/);
  });
});

describe("hallmark-polish: gold-ink contrast", () => {
  const goldInk = token("gold-ink")!;
  const lights = { white: token("white")!, cream: token("cream")! };

  it.each(Object.entries(lights))("gold-ink text on %s is at least 4.5:1 (AA)", (_name, bg) => {
    expect(bg).toBeDefined();
    expect(contrast(goldInk, bg)).toBeGreaterThanOrEqual(4.5);
  });

  it("the plain gold token fails AA on the light backgrounds (why gold-ink exists)", () => {
    const gold = token("gold")!;
    expect(contrast(gold, lights.white)).toBeLessThan(4.5);
    expect(contrast(gold, lights.cream)).toBeLessThan(4.5);
  });

  // Plain text-gold is only legal on icons (size-*) and on the dark surfaces listed here.
  const darkGoldAllow: { file: string; has: string; why: string }[] = [
    { file: "components/site/culinary.tsx", has: "text-xs font-medium text-gold", why: "tag on bg-kaala/45 card" },
    { file: "components/site/testimonials.tsx", has: "text-xs font-medium text-gold", why: "handle on kaala reel" },
    { file: "components/site/testimonials.tsx", has: "gap-0.5 text-gold", why: "star glyphs, role=img" },
    { file: "components/site/footer.tsx", has: "text-gold/25", why: "aria-hidden decorative wordmark" },
  ];

  it("plain text-gold is never used for text on light backgrounds", () => {
    const bad: string[] = [];
    for (const { file, src } of tsxFiles) {
      for (const { text, line } of literals(src)) {
        if (!/(^|\s)text-gold(?!-ink)\b/.test(text)) continue;
        if (/(^|\s)size-\d/.test(text)) continue; // icon
        if (darkGoldAllow.some((a) => a.file === file && text.includes(a.has))) continue;
        bad.push(`${file}:${line} ${text}`);
      }
    }
    expect(bad).toEqual([]);
  });
});

describe("hallmark-polish: tsx source", () => {
  it("has no transition-all", () => {
    const bad = tsxFiles.filter((f) => /\btransition-all\b/.test(f.src)).map((f) => f.file);
    expect(bad).toEqual([]);
  });

  it("no <Image>/<img> scales on hover", () => {
    const bad: string[] = [];
    for (const { file, src } of tsxFiles) {
      for (const m of src.matchAll(/<(Image|img)\b[\s\S]*?\/?>/g)) {
        if (/(group-)?hover:scale|group-focus[\w-]*:scale/.test(m[0])) {
          bad.push(`${file}:${lineOf(src, m.index!)}`);
        }
      }
    }
    expect(bad).toEqual([]);
  });

  it("backdrop-blur appears only in nav.tsx, ui/dialog.tsx and ui/sheet.tsx", () => {
    const allow = ["components/site/nav.tsx", "components/ui/dialog.tsx", "components/ui/sheet.tsx"];
    const users = tsxFiles.filter((f) => /backdrop-blur/.test(f.src)).map((f) => f.file);
    expect(users.filter((u) => !allow.includes(u))).toEqual([]);
  });

  it("has no em or en dash in components/ or app/ copy (blog prose lives in lib/)", () => {
    const bad: string[] = [];
    for (const { file, src } of tsxFiles) {
      if (!/^(components|app)\//.test(file)) continue;
      for (const m of src.matchAll(/—|\s–\s|\\u2014|\\u2013|&mdash;|&ndash;/g)) {
        bad.push(`${file}:${lineOf(src, m.index!)}`);
      }
    }
    expect(bad).toEqual([]);
  });

  it("has no middle-dot joined meta strings in UI (the page-title template is not UI copy)", () => {
    const allow = [{ file: "app/layout.tsx", has: '"%s · Aaroha"' }];
    const bad: string[] = [];
    for (const { file, src } of tsxFiles) {
      src.split("\n").forEach((text, i) => {
        if (!/·|\\u00b7|&middot;|&#183;/.test(text)) return;
        if (allow.some((a) => a.file === file && text.includes(a.has))) return;
        bad.push(`${file}:${i + 1} ${text.trim()}`);
      });
    }
    expect(bad).toEqual([]);
  });

  it("the blog byline joins date and reading time with at most one dot", () => {
    const blog = tsxFiles.find((f) => f.file === "app/blog/[slug]/page.tsx")!;
    expect(blog).toBeDefined();
    const byline = blog.src.slice(blog.src.indexOf("<time"), blog.src.indexOf("min read"));
    expect(byline.match(/[·•]/g)?.length ?? 0).toBeLessThanOrEqual(1);
  });

  it("no uppercase or tracking classes on text of 15px or less (wordmarks excepted)", () => {
    const wordmarks = ["components/site/footer.tsx", "components/site/logo.tsx"];
    const bad: string[] = [];
    for (const { file, src } of tsxFiles) {
      if (wordmarks.includes(file)) continue;
      for (const { text, line } of classChunks(src)) {
        if (!hasSmallText(text)) continue;
        if (/(^|[\s:"'`])(uppercase|tracking-[\w[\].-]+)/.test(text)) bad.push(`${file}:${line}`);
      }
    }
    expect([...new Set(bad)]).toEqual([]);
  });

  it("uses no hex colour literals in class names (tokens instead)", () => {
    const bad: string[] = [];
    for (const { file, src } of tsxFiles) {
      for (const m of src.matchAll(/[\w:]+-\[#[0-9a-fA-F]{3,8}\]/g)) {
        bad.push(`${file}:${lineOf(src, m.index!)} ${m[0]}`);
      }
    }
    expect(bad).toEqual([]);
  });

  it("the WhatsApp FAB uses the bg-whatsapp token", () => {
    const fab = tsxFiles.find((f) => f.file === "components/site/whatsapp-fab.tsx")!;
    expect(fab).toBeDefined();
    expect(fab.src).toMatch(/\bbg-whatsapp\b/);
    expect(fab.src).not.toMatch(/#25d366/i);
  });

  it.each(["components/site/section-header.tsx", "components/site/page-hero.tsx"])(
    "%s takes no eyebrow prop",
    (file) => {
      const f = tsxFiles.find((t) => t.file === file)!;
      expect(f).toBeDefined();
      expect(f.src).not.toMatch(/\beyebrow\b/);
    },
  );

  it("no component passes an eyebrow prop", () => {
    const bad = tsxFiles.filter((f) => /\beyebrow=/.test(f.src)).map((f) => f.file);
    expect(bad).toEqual([]);
  });

  it("Reveal renders a plain element under reduced motion", () => {
    const reveal = tsxFiles.find((f) => f.file === "components/site/reveal.tsx")!;
    expect(reveal.src).toMatch(/useReducedMotion\(\)/);
    expect(reveal.src).toMatch(/if\s*\(\s*\w+\s*\)\s*return\s*<div\b/);
  });
});
