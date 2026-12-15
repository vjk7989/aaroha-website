import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { elements, experiences, getExperience, wellnessProgrammes } from "@/lib/experiences";
import { asset } from "@/lib/asset";

const publicDir = path.resolve(__dirname, "../../public");
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/+$/, "");

/** Map a (possibly prefixed) public URL back to a file on disk. */
function toPublicFile(p: string) {
  const url = asset(p);
  const local = basePath && url.startsWith(basePath) ? url.slice(basePath.length) : url;
  return path.join(publicDir, ...local.split("/").filter(Boolean));
}

const primaryKeywords: Record<string, string[]> = {
  celebrations: ["birthday", "baby shower", "Bengaluru"],
  weddings: ["intimate wedding venue"],
  corporate: ["corporate offsite"],
  wellness: ["sound healing"],
};

const typos = [
  "Aaronha",
  "Aaron ",
  "Fire-alt ",
  "Fala",
  "halidi",
  "patelside",
  "detocifying",
  "Facilitiated",
];

describe("experiences data", () => {
  it("has exactly 4 experiences", () => {
    expect(experiences).toHaveLength(4);
  });

  it("orders slugs celebrations, weddings, corporate, wellness", () => {
    expect(experiences.map((e) => e.slug)).toEqual([
      "celebrations",
      "weddings",
      "corporate",
      "wellness",
    ]);
  });

  it("numbers them 01 to 04 in order", () => {
    expect(experiences.map((e) => e.number)).toEqual(["01", "02", "03", "04"]);
  });

  it.each(experiences.map((e) => [e.slug, e.description] as const))(
    "%s description is between 50 and 155 characters (inclusive)",
    (_slug, description) => {
      expect(description.length).toBeGreaterThanOrEqual(50);
      expect(description.length).toBeLessThanOrEqual(155);
    },
  );

  it("has unique descriptions", () => {
    const d = experiences.map((e) => e.description);
    expect(new Set(d).size).toBe(d.length);
  });

  it.each(Object.entries(primaryKeywords))(
    "%s description contains its primary keyword(s) from the SEO map",
    (slug, words) => {
      const e = getExperience(slug)!;
      expect(e).toBeDefined();
      for (const w of words) expect(e.description.toLowerCase()).toContain(w.toLowerCase());
    },
  );

  it('no description uses the home page term "private event estate"', () => {
    for (const e of experiences) {
      expect(e.description.toLowerCase()).not.toContain("private event estate");
    }
  });

  it("has unique titles and unique seoTitles", () => {
    const t = experiences.map((e) => e.title);
    const s = experiences.map((e) => e.seoTitle);
    expect(new Set(t).size).toBe(4);
    expect(new Set(s).size).toBe(4);
    for (const e of experiences) {
      expect(e.title.trim()).not.toBe("");
      expect(e.seoTitle.trim()).not.toBe("");
    }
  });

  it.each(experiences.map((e) => [e.slug, e] as const))(
    "%s hero and photos point to existing files in public/images",
    (_slug, e) => {
      const paths = [e.hero, ...e.photos];
      expect(e.photos.length).toBeGreaterThan(0);
      for (const p of paths) {
        expect(p.startsWith("/images/")).toBe(true);
        expect(fs.existsSync(toPublicFile(p)), `missing file for ${p}`).toBe(true);
      }
    },
  );

  it.each(experiences.map((e) => [e.slug, e] as const))(
    "%s has non-empty experience and addedValue lists with no blank entries",
    (_slug, e) => {
      expect(e.experience.length).toBeGreaterThan(0);
      expect(e.addedValue.length).toBeGreaterThan(0);
      for (const item of [...e.experience, ...e.addedValue]) expect(item.trim()).not.toBe("");
    },
  );

  it.each(["weddings", "corporate"])("%s has a timeline of 3 or more steps", (slug) => {
    const e = getExperience(slug)!;
    expect(e.timeline).toBeDefined();
    expect(e.timeline!.length).toBeGreaterThanOrEqual(3);
    for (const step of e.timeline!) {
      expect(step.time.trim()).not.toBe("");
      expect(step.title.trim()).not.toBe("");
    }
  });

  it("carries none of the PDF typos", () => {
    const blob = JSON.stringify({ experiences, elements, wellnessProgrammes });
    for (const t of typos) expect(blob, `found typo "${t}"`).not.toContain(t);
  });

  it("carries none of the PDF typos in the experience components", () => {
    const files = [
      "components/site/experiences.tsx",
      "components/site/wellness-elements.tsx",
      "components/site/services-directory.tsx",
      "components/site/culinary.tsx",
      "app/experiences/[slug]/page.tsx",
    ];
    for (const f of files) {
      const src = fs.readFileSync(path.resolve(__dirname, "..", f), "utf8");
      for (const t of typos) expect(src, `found typo "${t}" in ${f}`).not.toContain(t);
    }
  });
});

describe("getExperience", () => {
  it("returns the matching experience", () => {
    expect(getExperience("weddings")?.slug).toBe("weddings");
  });

  it.each(["", "unknown", "Weddings", "weddings/", " weddings"])(
    "returns undefined for %j",
    (slug) => {
      expect(getExperience(slug)).toBeUndefined();
    },
  );
});

describe("elements", () => {
  it("has 6 entries with the expected Sanskrit names in order", () => {
    expect(elements.map((e) => e.sanskrit)).toEqual([
      "Akasha",
      "Jala",
      "Prithvi",
      "Prithvi",
      "Agni",
      "Vayu",
    ]);
  });

  it("has the expected titles in order", () => {
    expect(elements.map((e) => e.title)).toEqual([
      "Sound healing",
      "Water spa",
      "Soil walk",
      "Mud bath",
      "Fire altars",
      "Guided meditation",
    ]);
  });
});

describe("wellnessProgrammes", () => {
  it("formats include 60-minute, half-day and 24-hour", () => {
    const f = wellnessProgrammes.formats.join(" | ").toLowerCase();
    expect(f).toContain("60-minute");
    expect(f).toContain("half-day");
    expect(f).toContain("24-hour");
  });

  it("has non-empty practitioners and pairedWith lists", () => {
    expect(wellnessProgrammes.practitioners.length).toBeGreaterThan(0);
    expect(wellnessProgrammes.pairedWith.length).toBeGreaterThan(0);
  });
});
