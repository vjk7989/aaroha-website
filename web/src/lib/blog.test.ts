import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import path from "node:path";
import { getPost, posts, relatedPosts, type Block, type Post } from "@/lib/blog";
import { experiences } from "@/lib/experiences";

const SLUGS = [
  "baby-shower-ideas-bengaluru",
  "haldi-mehendi-planning-guide",
  "one-day-team-offsite-agenda",
  "what-is-a-sound-bath",
  "24-hour-family-staycation",
] as const;

// Loose primary keyword(s) per post (all must appear in title or description).
const PRIMARY: Record<(typeof SLUGS)[number], string[]> = {
  "baby-shower-ideas-bengaluru": ["baby shower"],
  "haldi-mehendi-planning-guide": ["haldi", "mehendi"],
  "one-day-team-offsite-agenda": ["offsite agenda"],
  "what-is-a-sound-bath": ["sound bath"],
  "24-hour-family-staycation": ["family staycation"],
};

// Primary keywords owned by other URLs: posts must not target them.
const OTHER_URL_KEYWORDS = [
  "private event estate",
  "intimate wedding venue",
  "corporate offsite venue",
  "birthday & baby shower venue",
  "wellness retreat near bengaluru",
];

const OWNER_LINK: Record<(typeof SLUGS)[number], { href: string; anchor: string }> = {
  "baby-shower-ideas-bengaluru": {
    href: "/experiences/celebrations/",
    anchor: "birthday & baby shower venue in Bengaluru",
  },
  "haldi-mehendi-planning-guide": {
    href: "/experiences/weddings/",
    anchor: "intimate wedding venue in Bengaluru",
  },
  "one-day-team-offsite-agenda": {
    href: "/experiences/corporate/",
    anchor: "corporate offsite venue near Bengaluru",
  },
  "what-is-a-sound-bath": {
    href: "/experiences/wellness/",
    anchor: "sound healing & wellness retreat near Bengaluru",
  },
  "24-hour-family-staycation": { href: "/", anchor: "private event estate in Bengaluru" },
};

const LINK_RE = /\[([^\]]+)\]\(([^)]+)\)/g;

function blockTexts(b: Block): string[] {
  return "items" in b ? b.items : [b.text];
}

function allText(p: Post): string {
  return p.body.flatMap(blockTexts).join("\n");
}

function links(p: Post): { anchor: string; href: string }[] {
  return [...allText(p).matchAll(LINK_RE)].map((m) => ({ anchor: m[1], href: m[2] }));
}

function wordCount(p: Post): number {
  const plain = allText(p).replace(LINK_RE, "$1");
  return plain.split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;
}

const validTargets = new Set<string>([
  "/",
  "/#book",
  "/#faq",
  ...experiences.map((e) => `/experiences/${e.slug}/`),
  ...posts.map((p) => `/blog/${p.slug}/`),
]);

describe("blog posts data", () => {
  it("has exactly 5 posts with slugs in keyword-map order", () => {
    expect(posts.map((p) => p.slug)).toEqual([...SLUGS]);
  });

  it("titles are unique", () => {
    expect(new Set(posts.map((p) => p.title)).size).toBe(posts.length);
  });

  it("descriptions are unique, non-empty and at most 160 chars", () => {
    expect(new Set(posts.map((p) => p.description)).size).toBe(posts.length);
    for (const p of posts) {
      expect(p.description.length, p.slug).toBeGreaterThan(0);
      expect(p.description.length, p.slug).toBeLessThanOrEqual(160);
    }
  });

  it.each(SLUGS)("%s: title or description contains its primary keyword", (slug) => {
    const p = getPost(slug)!;
    const hay = `${p.title} ${p.description}`.toLowerCase();
    for (const kw of PRIMARY[slug]) expect(hay, kw).toContain(kw);
  });

  it.each(SLUGS)("%s: no cannibalization of another URL's primary keyword", (slug) => {
    const p = getPost(slug)!;
    const hay = `${p.title} ${p.description}`.toLowerCase();
    for (const kw of OTHER_URL_KEYWORDS) expect(hay, kw).not.toContain(kw);
  });

  it.each(SLUGS)("%s: body word count is within 900-1400", (slug) => {
    const n = wordCount(getPost(slug)!);
    expect(n).toBeGreaterThanOrEqual(900);
    expect(n).toBeLessThanOrEqual(1400);
  });

  it.each(SLUGS)("%s: has 3-5 takeaways, all non-empty", (slug) => {
    const t = getPost(slug)!.takeaways;
    expect(t.length).toBeGreaterThanOrEqual(3);
    expect(t.length).toBeLessThanOrEqual(5);
    for (const s of t) expect(s.trim()).not.toBe("");
  });

  it.each(SLUGS)("%s: has at least one H2", (slug) => {
    expect(getPost(slug)!.body.some((b) => b.type === "h2")).toBe(true);
  });

  it.each(SLUGS)("%s: has 2-3 internal links", (slug) => {
    const l = links(getPost(slug)!);
    expect(l.length).toBeGreaterThanOrEqual(2);
    expect(l.length).toBeLessThanOrEqual(3);
  });

  it.each(SLUGS)("%s: links to its owner page with the exact primary anchor", (slug) => {
    const { href, anchor } = OWNER_LINK[slug];
    expect(links(getPost(slug)!)).toContainEqual({ anchor, href });
  });

  it.each(SLUGS)("%s: every link target exists and none points to itself", (slug) => {
    for (const l of links(getPost(slug)!)) {
      expect(validTargets.has(l.href), l.href).toBe(true);
      expect(l.href).not.toBe(`/blog/${slug}/`);
    }
  });

  it.each(SLUGS)("%s: hero image file exists in public/images", (slug) => {
    const p = getPost(slug)!;
    expect(p.image).toMatch(/^\/images\/[^/]+\.(jpg|jpeg|png|webp|avif)$/);
    expect(existsSync(path.join(process.cwd(), "public", p.image))).toBe(true);
    expect(p.imageAlt.trim()).not.toBe("");
  });

  it.each(SLUGS)("%s: date is ISO yyyy-mm-dd and valid", (slug) => {
    const d = getPost(slug)!.date;
    expect(d).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(Number.isNaN(new Date(d).getTime())).toBe(false);
  });

  it.each(SLUGS)("%s: no prices, no medical claims, no 'Nakshatra'", (slug) => {
    const p = getPost(slug)!;
    const text = [p.title, p.description, p.imageAlt, ...p.takeaways, allText(p)].join("\n");
    expect(text).not.toContain("₹");
    expect(text).not.toMatch(/\bRs\.?\s*\d|\bRs\b/);
    expect(text).not.toMatch(/\b(cures?|treats|heals)\b/i);
    expect(text).not.toMatch(/nakshatra/i);
  });
});

describe("getPost", () => {
  it("returns the post for a known slug", () => {
    expect(getPost("what-is-a-sound-bath")?.slug).toBe("what-is-a-sound-bath");
  });

  it.each(["unknown", "", "BABY-SHOWER-IDEAS-BENGALURU", "baby-shower-ideas-bengaluru/"])(
    "returns undefined for %j",
    (s) => {
      expect(getPost(s)).toBeUndefined();
    },
  );
});

describe("relatedPosts", () => {
  it.each(SLUGS)("%s: defaults to 2 unique posts excluding itself", (slug) => {
    const r = relatedPosts(slug);
    expect(r).toHaveLength(2);
    expect(r.map((p) => p.slug)).not.toContain(slug);
    expect(new Set(r.map((p) => p.slug)).size).toBe(2);
  });

  it("returns n unique posts for n = 1, 3, 4", () => {
    for (const n of [1, 3, 4]) {
      const r = relatedPosts(SLUGS[2], n);
      expect(r).toHaveLength(n);
      expect(new Set(r.map((p) => p.slug)).size).toBe(n);
      expect(r.map((p) => p.slug)).not.toContain(SLUGS[2]);
    }
  });

  it("caps at the 4 other posts when n exceeds what is available", () => {
    const r = relatedPosts(SLUGS[0], 10);
    expect(r).toHaveLength(4);
    expect(r.map((p) => p.slug)).not.toContain(SLUGS[0]);
  });

  it("returns an empty list for n = 0", () => {
    expect(relatedPosts(SLUGS[0], 0)).toEqual([]);
  });

  it("for an unknown slug returns n posts from the set", () => {
    const r = relatedPosts("nope", 2);
    expect(r).toHaveLength(2);
  });
});
