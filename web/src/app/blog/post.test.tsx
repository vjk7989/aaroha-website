import { describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import PostPage, {
  dynamicParams,
  generateMetadata,
  generateStaticParams,
} from "@/app/blog/[slug]/page";
import { getPost, posts } from "@/lib/blog";

// next/link strips a non-root trailing slash when __NEXT_TRAILING_SLASH is unset (vitest);
// the build keeps it via next.config trailingSlash. Same normalisation as nav.test.tsx.
const renderedHref = (href: string) => href.replace(/(.)\/(?=[?#]|$)/, "$1");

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

// Shared chrome carries its own /#book and WhatsApp links; stub it so the
// assertions only see what the post page itself renders.
vi.mock("@/components/site/nav", () => ({ Nav: () => <nav data-testid="nav" /> }));
vi.mock("@/components/site/footer", () => ({ Footer: () => <footer data-testid="footer" /> }));
vi.mock("@/components/site/final-cta", () => ({
  FinalCta: () => <section data-testid="final-cta" />,
}));

const SLUGS = [
  "baby-shower-ideas-bengaluru",
  "haldi-mehendi-planning-guide",
  "one-day-team-offsite-agenda",
  "what-is-a-sound-bath",
  "24-hour-family-staycation",
] as const;
const NOT_FOUND = /NEXT_(NOT_FOUND|HTTP_ERROR_FALLBACK;404)/;

const p = (slug: string) => ({ params: Promise.resolve({ slug }) });

async function renderPage(slug: string) {
  return render(await PostPage(p(slug)));
}

type LdNode = Record<string, unknown>;

function jsonLdNodes(container: HTMLElement): { raw: string[]; nodes: LdNode[] } {
  const scripts = [...container.ownerDocument.querySelectorAll('script[type="application/ld+json"]')];
  const raw = scripts.map((s) => s.innerHTML);
  const nodes = raw.flatMap((r) => {
    const parsed = JSON.parse(r) as LdNode | LdNode[];
    const arr = Array.isArray(parsed) ? parsed : [parsed];
    return arr.flatMap((n) => (Array.isArray(n["@graph"]) ? (n["@graph"] as LdNode[]) : [n]));
  });
  return { raw, nodes };
}

describe("blog/[slug] route config", () => {
  it("generateStaticParams returns exactly the 5 slugs in order", () => {
    expect(generateStaticParams()).toEqual(SLUGS.map((slug) => ({ slug })));
  });

  it("disables dynamic params", () => {
    expect(dynamicParams).toBe(false);
  });
});

describe("blog/[slug] generateMetadata", () => {
  it.each(SLUGS)("%s: title, description and canonical", async (slug) => {
    const post = getPost(slug)!;
    const m = await generateMetadata(p(slug));
    expect(m.title).toBe(post.title);
    expect(m.description).toBe(post.description);
    expect(m.alternates?.canonical).toBe(`/blog/${slug}/`);
  });

  it.each(SLUGS)("%s: OG is an article with publishedTime and an absolute image", async (slug) => {
    const post = getPost(slug)!;
    const m = await generateMetadata(p(slug));
    const og = m.openGraph as Record<string, unknown>;
    expect(og.type).toBe("article");
    expect(og.publishedTime).toBe(post.date);
    const images = og.images as { url: string }[];
    expect(images.length).toBeGreaterThan(0);
    expect(images[0].url).toMatch(/^https:\/\//);
    expect(images[0].url).toContain(post.image);
  });

  it("returns empty metadata for an unknown slug", async () => {
    expect(await generateMetadata(p("not-a-post"))).toEqual({});
  });
});

describe("blog/[slug] notFound", () => {
  it.each(["not-a-post", "", "BABY-SHOWER-IDEAS-BENGALURU"])(
    "unknown slug %j calls notFound",
    async (slug) => {
      await expect(PostPage(p(slug))).rejects.toThrow(NOT_FOUND);
    },
  );
});

describe.each(SLUGS)("blog/[slug] render: %s", (slug) => {
  const post = posts.find((x) => x.slug === slug)!;

  it("has exactly one h1 equal to the title", async () => {
    await renderPage(slug);
    const h1s = screen.getAllByRole("heading", { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent(post.title);
  });

  it("has a <time dateTime> with the post date", async () => {
    const { container } = await renderPage(slug);
    const time = container.querySelector("time");
    expect(time).toHaveAttribute("dateTime", post.date);
    expect(time!.textContent).toContain(post.date.slice(0, 4));
  });

  it("renders every takeaway", async () => {
    await renderPage(slug);
    for (const t of post.takeaways) expect(screen.getByText(t)).toBeInTheDocument();
  });

  it("has a breadcrumb linking to / and /blog/", async () => {
    await renderPage(slug);
    const crumb = screen.getByRole("navigation", { name: /breadcrumb/i });
    const hrefs = within(crumb)
      .getAllByRole("link")
      .map((a) => a.getAttribute("href"));
    expect(hrefs).toEqual(expect.arrayContaining(["/", renderedHref("/blog/")]));
  });

  it("has a /#book link and a wa.me/919742722000 link", async () => {
    const { container } = await renderPage(slug);
    const hrefs = [...container.querySelectorAll("a")].map((a) => a.getAttribute("href") ?? "");
    expect(hrefs).toContain("/#book");
    expect(hrefs.some((h) => h.includes("wa.me/919742722000"))).toBe(true);
  });

  it("shows 2 related cards, not including itself", async () => {
    await renderPage(slug);
    const heading = screen.getByRole("heading", { level: 2, name: /keep reading/i });
    const section = heading.closest("section")!;
    const hrefs = within(section)
      .getAllByRole("link")
      .map((a) => a.getAttribute("href"));
    expect(hrefs).toHaveLength(2);
    expect(new Set(hrefs).size).toBe(2);
    expect(hrefs).not.toContain(renderedHref(`/blog/${slug}/`));
    for (const h of hrefs) expect(h).toMatch(/^\/blog\/[^/]+\/?$/);
  });

  it("emits BlogPosting and BreadcrumbList JSON-LD with no raw '<'", async () => {
    const { container } = await renderPage(slug);
    const { raw, nodes } = jsonLdNodes(container);
    expect(raw.length).toBeGreaterThan(0);
    for (const r of raw) expect(r).not.toContain("<");

    const bp = nodes.find((n) => n["@type"] === "BlogPosting")!;
    expect(bp).toBeDefined();
    expect(bp.headline).toBe(post.title);
    expect(bp.datePublished).toBe(post.date);
    expect((bp.publisher as LdNode).name).toBe("Aaroha");

    const bc = nodes.find((n) => n["@type"] === "BreadcrumbList")!;
    expect(bc).toBeDefined();
    const items = bc.itemListElement as { item: string; position: number }[];
    expect(items.map((i) => i.position)).toEqual([1, 2, 3]);
    expect(items[1].item).toMatch(/\/blog\/$/);
    expect(items[2].item).toMatch(new RegExp(`/blog/${slug}/$`));
  });
});
