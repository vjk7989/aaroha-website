import { describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import ExperiencePage, {
  dynamicParams,
  generateMetadata,
  generateStaticParams,
} from "@/app/experiences/[slug]/page";
import { experiences, getExperience, wellnessProgrammes } from "@/lib/experiences";

vi.mock("next/image", () => ({
  default: ({
    src,
    alt,
    fill: _fill,
    priority: _priority,
    ...rest
  }: Record<string, unknown>) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src as string} alt={alt as string} {...rest} />
  ),
}));

// Shared chrome carries its own links (WhatsApp, /experiences, /#book); stub it so the
// assertions below only see what the experience page itself renders.
vi.mock("@/components/site/nav", () => ({ Nav: () => <nav data-testid="nav" /> }));
vi.mock("@/components/site/footer", () => ({ Footer: () => <footer data-testid="footer" /> }));
vi.mock("@/components/site/final-cta", () => ({
  FinalCta: () => <section data-testid="final-cta" />,
}));

const slugs = ["celebrations", "weddings", "corporate", "wellness"] as const;
const NOT_FOUND = /NEXT_(NOT_FOUND|HTTP_ERROR_FALLBACK;404)/;

const p = (slug: string) => ({ params: Promise.resolve({ slug }) });

async function renderPage(slug: string) {
  const ui = await ExperiencePage(p(slug));
  return render(ui);
}

describe("experiences/[slug] route config", () => {
  it("generateStaticParams returns exactly the 4 slugs in order", () => {
    expect(generateStaticParams()).toEqual(slugs.map((slug) => ({ slug })));
  });

  it("disables dynamic params", () => {
    expect(dynamicParams).toBe(false);
  });
});

describe("experiences/[slug] generateMetadata", () => {
  it.each(slugs)("%s: title is the seoTitle and description matches the data", async (slug) => {
    const e = getExperience(slug)!;
    const m = await generateMetadata(p(slug));
    expect(m.title).toBe(e.seoTitle);
    expect(m.description).toBe(e.description);
  });

  it.each(slugs)("%s: canonical is /experiences/<slug>/", async (slug) => {
    const m = await generateMetadata(p(slug));
    expect(m.alternates?.canonical).toBe(`/experiences/${slug}/`);
  });

  it.each(slugs)("%s: OG image is an absolute https URL to the hero", async (slug) => {
    const e = getExperience(slug)!;
    const m = await generateMetadata(p(slug));
    const images = m.openGraph?.images as { url: string }[];
    expect(Array.isArray(images)).toBe(true);
    expect(images.length).toBeGreaterThan(0);
    const url = String(images[0].url);
    expect(url).toMatch(/^https:\/\/[^/]+\//);
    expect(url.endsWith(e.hero)).toBe(true);
  });

  it.each(slugs)("%s: OG url is absolute and ends with the canonical path", async (slug) => {
    const m = await generateMetadata(p(slug));
    const url = String(m.openGraph?.url);
    expect(url).toMatch(/^https:\/\//);
    expect(url.endsWith(`/experiences/${slug}/`)).toBe(true);
  });

  it.each(["unknown", "", "Weddings"])(
    "returns empty metadata (no title/canonical) for unknown slug %j",
    async (slug) => {
      const m = await generateMetadata(p(slug));
      expect(m.title).toBeUndefined();
      expect(m.alternates).toBeUndefined();
    },
  );
});

describe("experiences/[slug] page", () => {
  it.each(["unknown", "", "WEDDINGS", "weddings/"])(
    "throws notFound for bad slug %j",
    async (slug) => {
      await expect(ExperiencePage(p(slug))).rejects.toThrow(NOT_FOUND);
    },
  );

  it.each(slugs)("%s: renders exactly one h1 equal to the title", async (slug) => {
    await renderPage(slug);
    const h1s = screen.getAllByRole("heading", { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent(getExperience(slug)!.title);
  });

  it.each(slugs)(
    '%s: a lede "<Title> at Aaroha, an event estate in Anekal, Bengaluru." comes right before the story (ADR-17)',
    async (slug) => {
      const e = getExperience(slug)!;
      const { container } = await renderPage(slug);
      const lede = `${e.title} at Aaroha, an event estate in Anekal, Bengaluru.`;
      const ps = Array.from(container.querySelectorAll("p"));
      const ledeIdx = ps.findIndex((el) => el.textContent?.replace(/\s+/g, " ").trim() === lede);
      expect(ledeIdx, lede).toBeGreaterThanOrEqual(0);
      const storyIdx = ps.findIndex((el) => el.textContent?.trim() === e.story.trim());
      expect(storyIdx).toBeGreaterThan(ledeIdx);
      // No body paragraph comes between the lede and the story.
      expect(storyIdx).toBe(ledeIdx + 1);
      // It is the first paragraph of the body after the h1.
      const h1 = screen.getByRole("heading", { level: 1 });
      const firstBodyP = ps.find(
        (el) => (h1.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0,
      );
      expect(firstBodyP).toBe(ps[ledeIdx]);
    },
  );

  it.each(slugs)("%s: the lede appears exactly once", async (slug) => {
    const e = getExperience(slug)!;
    await renderPage(slug);
    expect(screen.getAllByText(`${e.title} at Aaroha, an event estate in Anekal, Bengaluru.`)).toHaveLength(1);
  });

  it.each(slugs)("%s: renders the experience and added-value lists", async (slug) => {
    const e = getExperience(slug)!;
    await renderPage(slug);
    // v2: both h2s share one wrapper, so scope each to the list that directly follows it.
    for (const heading of ["The experience", "Added value"]) {
      const h2 = screen.getByRole("heading", { level: 2, name: heading });
      const list = h2.nextElementSibling as HTMLElement;
      expect(list?.tagName, heading).toBe("UL");
      const items = within(list)
        .getAllByRole("listitem")
        .map((li) => li.textContent);
      expect(items).toEqual(heading === "The experience" ? e.experience : e.addedValue);
    }
  });

  it.each(slugs)("%s: renders each experience / added-value item exactly once (no duplication)", async (slug) => {
    const e = getExperience(slug)!;
    const { container } = await renderPage(slug);
    const lis = Array.from(container.querySelectorAll("li")).map((li) => li.textContent);
    // The data legitimately repeats some strings (a chip, or a wellness practitioner), so the
    // expected count is the number of rendered sources that carry it, never more.
    const sources: string[] = [
      ...e.chips,
      ...e.experience,
      ...e.addedValue,
      ...(slug === "wellness"
        ? [...wellnessProgrammes.practitioners, ...wellnessProgrammes.formats, ...wellnessProgrammes.pairedWith]
        : []),
    ];
    for (const item of [...e.experience, ...e.addedValue]) {
      const expected = sources.filter((t) => t === item).length;
      expect(lis.filter((t) => t === item), item).toHaveLength(expected);
    }
  });

  it.each(slugs)("%s: hero shows the h1 and the format pill, with no \"Experience 0N\" eyebrow (ADR-16)", async (slug) => {
    const e = getExperience(slug)!;
    await renderPage(slug);
    expect(screen.getByRole("heading", { level: 1, name: e.title })).toBeInTheDocument();
    expect(screen.getAllByText(e.format).length).toBeGreaterThanOrEqual(1);
    expect(screen.queryByText(`Experience ${e.number}`)).toBeNull();
  });

  it.each(slugs)('%s: format string joins options with "or", never a middle dot (ADR-16)', (slug) => {
    const e = getExperience(slug)!;
    expect(e.format).not.toContain("\u00b7");
    expect(e.format).not.toMatch(/\s[\u2013\u2014]\s?|\u2014/);
  });

  it("weddings: renders the timeline steps", async () => {
    const e = getExperience("weddings")!;
    await renderPage("weddings");
    for (const step of e.timeline!) {
      expect(screen.getByRole("heading", { level: 3, name: step.title })).toBeInTheDocument();
      expect(screen.getByText(step.time)).toBeInTheDocument();
    }
  });

  it("corporate: renders the timeline steps", async () => {
    const e = getExperience("corporate")!;
    await renderPage("corporate");
    for (const step of e.timeline!) {
      expect(screen.getByRole("heading", { level: 3, name: step.title })).toBeInTheDocument();
    }
  });

  it("celebrations (no timeline): renders no timeline steps from other pages", async () => {
    await renderPage("celebrations");
    expect(screen.queryByText("Haldi & mehendi")).toBeNull();
    expect(screen.queryByText("Strategy in the hall")).toBeNull();
  });

  it.each(slugs)("%s: links to /#book", async (slug) => {
    await renderPage(slug);
    const book = screen.getAllByRole("link").filter((a) => a.getAttribute("href") === "/#book");
    expect(book.length).toBeGreaterThanOrEqual(1);
  });

  it.each(slugs)(
    "%s: WhatsApp link goes to wa.me/919742722000 with prefilled text naming the title",
    async (slug) => {
      const e = getExperience(slug)!;
      await renderPage(slug);
      const wa = screen
        .getAllByRole("link")
        .filter((a) => (a.getAttribute("href") ?? "").includes("wa.me"));
      expect(wa).toHaveLength(1);
      const url = new URL(wa[0].getAttribute("href")!);
      expect(url.host).toBe("wa.me");
      expect(url.pathname).toBe("/919742722000");
      const text = url.searchParams.get("text");
      expect(text).not.toBeNull();
      expect(text).toContain(e.title);
      expect(wa[0]).toHaveAttribute("target", "_blank");
      expect(wa[0].getAttribute("rel")).toContain("noopener");
    },
  );

  it.each(slugs)("%s: links to the 3 other experiences, not itself", async (slug) => {
    await renderPage(slug);
    const hrefs = screen
      .getAllByRole("link")
      .map((a) => a.getAttribute("href") ?? "")
      .filter((h) => /^\/experiences\/[^/]+\/?$/.test(h))
      .map((h) => h.replace(/^\/experiences\//, "").replace(/\/$/, ""));
    const expected = experiences.map((e) => e.slug).filter((s) => s !== slug);
    expect(hrefs).toEqual(expected);
    expect(hrefs).not.toContain(slug);
  });

  it("celebrations and weddings include the services directory; corporate and wellness do not", async () => {
    for (const slug of slugs) {
      const { unmount } = await renderPage(slug);
      const has = screen.queryByRole("heading", { level: 3, name: "Musicians & DJ" }) !== null;
      expect(has, slug).toBe(slug === "celebrations" || slug === "weddings");
      unmount();
    }
  });

  it("wellness renders the elements and the programme formats", async () => {
    await renderPage("wellness");
    expect(screen.getAllByText("Prithvi")).toHaveLength(2);
    expect(screen.getByRole("heading", { level: 2, name: "Wellness programmes." })).toBeInTheDocument();
    expect(screen.getByText(/60-minute session: single element/)).toBeInTheDocument();
  });
});
