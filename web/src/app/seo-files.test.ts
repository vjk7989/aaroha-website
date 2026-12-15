import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import robots, { dynamic as robotsDynamic } from "@/app/robots";
import sitemap, { dynamic as sitemapDynamic } from "@/app/sitemap";
import { absoluteUrl, siteUrl } from "@/lib/seo";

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

  it('exports dynamic = "force-static"', () => {
    expect(sitemapDynamic).toBe("force-static");
  });
});

describe("public/llms.txt", () => {
  const file = path.resolve(__dirname, "../../public/llms.txt");

  it("exists and starts with # Nakshatra", () => {
    expect(existsSync(file)).toBe(true);
    expect(readFileSync(file, "utf8").replace(/^﻿/, "").startsWith("# Nakshatra")).toBe(true);
  });

  it("includes the phone number and absolute links under siteUrl", () => {
    const txt = readFileSync(file, "utf8");
    expect(txt).toContain("+91 97427 22000");
    const links = [...txt.matchAll(/\]\((https?:[^)\s]+)\)/g)].map((m) => m[1]);
    expect(links.length).toBeGreaterThan(0);
    expect(links.some((l) => l.startsWith(`${siteUrl}/`))).toBe(true);
    expect(txt).toContain(`${siteUrl}/contact/`);
  });
});

describe("app/icon.svg", () => {
  const file = path.resolve(__dirname, "icon.svg");

  it("exists, is an svg, and uses the clay colour #A4502E", () => {
    expect(existsSync(file)).toBe(true);
    const svg = readFileSync(file, "utf8");
    expect(svg).toMatch(/<svg[\s>]/);
    expect(svg.toLowerCase()).toContain("#a4502e");
  });
});
