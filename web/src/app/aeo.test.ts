// ADR-17 + seo-keyword-map.md: the home page owns "private event estate in Bengaluru".
// The AEO brand line ("Aaroha, an event estate in Anekal, Bengaluru") lives in page bodies,
// never in another page's <title>, H1 or meta description.
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { metadata as contactMeta } from "@/app/contact/page";
import { metadata as galleryMeta } from "@/app/gallery/page";
import { metadata as blogMeta } from "@/app/blog/page";
import { generateMetadata as experienceMeta } from "@/app/experiences/[slug]/page";
import { generateMetadata as postMeta } from "@/app/blog/[slug]/page";
import { experiences } from "@/lib/experiences";
import { posts } from "@/lib/blog";

const KEYWORD = /private event estate in Bengaluru/i;
const p = (slug: string) => ({ params: Promise.resolve({ slug }) });

/** Every title/description string a Metadata object exposes (page, OG, Twitter). */
function metaStrings(m: Metadata): string[] {
  const out: unknown[] = [m.title, m.description];
  const og = m.openGraph as { title?: unknown; description?: unknown } | undefined;
  const tw = m.twitter as { title?: unknown; description?: unknown } | undefined;
  out.push(og?.title, og?.description, tw?.title, tw?.description);
  return out
    .map((v) => (v && typeof v === "object" ? JSON.stringify(v) : v))
    .filter((v): v is string => typeof v === "string" && v.length > 0);
}

const src = (rel: string) => readFileSync(path.resolve(__dirname, rel), "utf8");

describe("AEO rule (2): only the home page uses the primary keyword", () => {
  it("the home (layout) description owns the keyword (positive control)", () => {
    const layout = src("./layout.tsx");
    const m = layout.match(/const description =\s*"([^"]+)"/);
    expect(m).not.toBeNull();
    expect(m![1]).toMatch(KEYWORD);
  });

  it("the regex catches the keyword in any case (guards the checks below)", () => {
    expect("A Private Event Estate In Bengaluru").toMatch(KEYWORD);
    expect("an event estate in Anekal, Bengaluru").not.toMatch(KEYWORD);
  });

  it.each([
    ["contact", contactMeta],
    ["gallery", galleryMeta],
    ["blog index", blogMeta],
  ] as const)("%s metadata has no keyword in title/description", (_name, m) => {
    const strings = metaStrings(m);
    expect(strings.length).toBeGreaterThan(0);
    for (const s of strings) expect(s).not.toMatch(KEYWORD);
  });

  it.each(["contact", "gallery", "blog"])(
    "%s page source has no keyword (covers the PageHero H1 and description)",
    (dir) => {
      expect(src(`./${dir}/page.tsx`)).not.toMatch(KEYWORD);
    },
  );

  it("covers all 4 experience pages", () => {
    expect(experiences).toHaveLength(4);
  });

  it.each(experiences.map((e) => e.slug))(
    "experience %s: metadata, H1 (title) and seoTitle have no keyword",
    async (slug) => {
      const e = experiences.find((x) => x.slug === slug)!;
      const strings = metaStrings(await experienceMeta(p(slug)));
      expect(strings.length).toBeGreaterThan(0);
      for (const s of [...strings, e.title, e.seoTitle, e.description]) expect(s).not.toMatch(KEYWORD);
    },
  );

  it("covers all 5 posts", () => {
    expect(posts).toHaveLength(5);
  });

  it.each(posts.map((x) => x.slug))(
    "post %s: metadata and H1 (title) have no keyword",
    async (slug) => {
      const post = posts.find((x) => x.slug === slug)!;
      const strings = metaStrings(await postMeta(p(slug)));
      expect(strings.length).toBeGreaterThan(0);
      for (const s of [...strings, post.title, post.description]) expect(s).not.toMatch(KEYWORD);
    },
  );

  it("the brand line used in bodies is not the keyword (no cannibalization via the lede)", () => {
    for (const e of experiences) {
      expect(`${e.title} at Aaroha, an event estate in Anekal, Bengaluru.`).not.toMatch(KEYWORD);
    }
  });
});
