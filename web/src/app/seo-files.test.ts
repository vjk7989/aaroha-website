import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import robots, { dynamic as robotsDynamic } from "@/app/robots";
import sitemap, { dynamic as sitemapDynamic } from "@/app/sitemap";
import { absoluteUrl, siteUrl } from "@/lib/seo";
import { experiences } from "@/lib/experiences";
import { posts } from "@/lib/blog";

describe("robots.ts", () => {
  it('allows "/" for all user agents', () => {
    const out = robots();
    const rules = Array.isArray(out.rules) ? out.rules : [out.rules];
    const all = rules.find((r) =>
      Array.isArray(r.userAgent) ? r.userAgent.includes("*") : r.userAgent === "*",
    );
    expect(all).toBeDefined();
    const allow = Array.isArray(all!.allow) ? all!.allow : [all!.allow];
    expect(allow).toContain("/");
    const disallow = all!.disallow === undefined ? [] : [all!.disallow].flat();
    expect(disallow).not.toContain("/");
  });

  it("points at the absolute sitemap URL", () => {
    expect(robots().sitemap).toBe(absoluteUrl("/sitemap.xml"));
  });

  it('exports dynamic = "force-static"', () => {
    expect(robotsDynamic).toBe("force-static");
  });
});

describe("sitemap.ts", () => {
  it("includes the absolute home and /contact/ URLs", () => {
    const urls = sitemap().map((e) => e.url);
    expect(urls).toContain(absoluteUrl("/"));
    expect(urls).toContain(absoluteUrl("/contact/"));
  });

  it("every URL starts with siteUrl and none repeat", () => {
    const urls = sitemap().map((e) => e.url);
    expect(urls.length).toBeGreaterThan(0);
    for (const u of urls) {
      expect(u.startsWith(`${siteUrl}/`), u).toBe(true);
      expect(u.replace("https://", ""), u).not.toContain("//");
    }
    expect(new Set(urls).size).toBe(urls.length);
  });

  it("includes /gallery/ and /blog/", () => {
    const urls = sitemap().map((e) => e.url);
    expect(urls).toContain(absoluteUrl("/gallery/"));
    expect(urls).toContain(absoluteUrl("/blog/"));
  });

  it("includes all 4 /experiences/<slug>/ pages", () => {
    const urls = sitemap().map((e) => e.url);
    expect(experiences).toHaveLength(4);
    for (const slug of ["celebrations", "weddings", "corporate", "wellness"]) {
      expect(urls).toContain(absoluteUrl(`/experiences/${slug}/`));
    }
  });

  it("includes every /blog/<slug>/ from posts", () => {
    const urls = sitemap().map((e) => e.url);
    expect(posts.length).toBeGreaterThan(0);
    for (const p of posts) expect(urls).toContain(absoluteUrl(`/blog/${p.slug}/`));
  });

  it("has exactly home + contact + gallery + blog + experiences + posts entries", () => {
    expect(sitemap()).toHaveLength(4 + experiences.length + posts.length);
  });

  it("every URL ends with a trailing slash (static export)", () => {
    for (const u of sitemap().map((e) => e.url)) expect(u.endsWith("/"), u).toBe(true);
  });

  it('exports dynamic = "force-static"', () => {
    expect(sitemapDynamic).toBe("force-static");
  });
});

describe("public/llms.txt", () => {
  const file = path.resolve(__dirname, "../../public/llms.txt");
  const read = () => readFileSync(file, "utf8").replace(/^\uFEFF/, "");

  it('exists and starts with "# Aaroha"', () => {
    expect(existsSync(file)).toBe(true);
    expect(read().startsWith("# Aaroha")).toBe(true);
  });

  it("mentions Anekal and the phone number", () => {
    const txt = read();
    expect(txt).toContain("Anekal");
    expect(txt).toContain("+91 97427 22000");
  });

  it("uses absolute links under siteUrl, including /contact/", () => {
    const txt = read();
    const links = [...txt.matchAll(/\]\((https?:[^)\s]+)\)/g)].map((m) => m[1]);
    expect(links.length).toBeGreaterThan(0);
    for (const l of links) expect(l.startsWith(`${siteUrl}/`), l).toBe(true);
    expect(txt).toContain(`${siteUrl}/contact/`);
  });

  it('has the "> Aaroha is a private event and wellness estate in Anekal, Bengaluru" blockquote right under "# Aaroha" (ADR-17)', () => {
    const lines = read().split(/\r?\n/);
    expect(lines[0]).toBe("# Aaroha");
    const next = lines.slice(1).find((l) => l.trim() !== "");
    expect(next).toBeDefined();
    expect(next!.startsWith("> Aaroha is a private event and wellness estate in Anekal, Bengaluru")).toBe(true);
  });

  it('has a "Pricing:" line with the phone number and no currency amount (ADR-17)', () => {
    const lines = read().split(/\r?\n/).filter((l) => /Pricing:/.test(l));
    expect(lines).toHaveLength(1);
    const line = lines[0];
    expect(line).toContain("+91 97427 22000");
    expect(line).not.toContain("\u20b9");
    expect(line).not.toMatch(/\b(Rs\.?|INR|lakh|rupees?)\b/i);
    // No digits besides the phone number and the 8-hour / 24-hour format names.
    const rest = ["+91 97427 22000", "8-hour", "24-hour"].reduce((s, t) => s.split(t).join(""), line);
    expect(rest).not.toMatch(/\d/);
  });

  it("has no currency amount anywhere in the file", () => {
    const txt = read();
    expect(txt).not.toContain("\u20b9");
    expect(txt).not.toMatch(/\b(Rs\.?|INR)\s?\d/i);
  });
  it('has no "Nakshatra"', () => {
    expect(read()).not.toMatch(/nakshatra/i);
  });
});

describe("app/icon.png", () => {
  const file = path.resolve(__dirname, "icon.png");

  it("replaces the old icon.svg", () => {
    expect(existsSync(file)).toBe(true);
    expect(existsSync(path.resolve(__dirname, "icon.svg"))).toBe(false);
  });

  it("is a 512x512 PNG (signature + IHDR)", () => {
    const buf = readFileSync(file);
    expect(buf.length).toBeGreaterThan(24);
    // PNG signature
    expect([...buf.subarray(0, 8)]).toEqual([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    // first chunk must be IHDR; width and height are big-endian uint32 at 16 and 20
    expect(buf.toString("ascii", 12, 16)).toBe("IHDR");
    expect(buf.readUInt32BE(16)).toBe(512);
    expect(buf.readUInt32BE(20)).toBe(512);
  });
});
