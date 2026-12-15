import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import BlogIndex, { metadata } from "@/app/blog/page";
import { posts } from "@/lib/blog";
import { experiences } from "@/lib/experiences";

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

vi.mock("@/components/site/nav", () => ({ Nav: () => <nav data-testid="nav" /> }));
vi.mock("@/components/site/footer", () => ({ Footer: () => <footer data-testid="footer" /> }));
vi.mock("@/components/site/final-cta", () => ({
  FinalCta: () => <section data-testid="final-cta" />,
}));

describe("/blog metadata", () => {
  it("title is Journal", () => {
    expect(metadata.title).toBe("Journal");
  });

  it("canonical is /blog/", () => {
    expect(metadata.alternates?.canonical).toBe("/blog/");
  });

  it("description is non-empty, at most 160 chars and unique vs posts and experiences", () => {
    const d = metadata.description!;
    expect(d.length).toBeGreaterThan(0);
    expect(d.length).toBeLessThanOrEqual(160);
    expect(posts.map((p) => p.description)).not.toContain(d);
    expect(experiences.map((e) => e.description)).not.toContain(d);
  });
});

describe("/blog render", () => {
  it("has exactly one h1, 'Notes from the estate'", () => {
    render(<BlogIndex />);
    const h1s = screen.getAllByRole("heading", { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent(/Notes from the estate/i);
  });

  it('the PageHero description\'s first sentence names "Aaroha" and "Anekal, Bengaluru" (ADR-17)', () => {
    render(<BlogIndex />);
    const h1 = screen.getByRole("heading", { level: 1 });
    const desc = h1.nextElementSibling as HTMLElement | null;
    expect(desc?.tagName).toBe("P");
    const text = desc!.textContent!.replace(/\s+/g, " ").trim();
    const first = text.split(/(?<=[.!?])\s+(?=[A-Z])/)[0];
    expect(first).toContain("Aaroha");
    expect(first).toContain("Anekal, Bengaluru");
    expect(first).toMatch(/Aaroha, an event estate in Anekal, Bengaluru/);
  });

  it("renders 5 cards linking to each post in order", () => {
    render(<BlogIndex />);
    const hrefs = screen
      .getAllByRole("link")
      .map((a) => a.getAttribute("href"))
      .filter((h) => h?.startsWith("/blog/"));
    // cards only; the index has no other /blog/* links
    expect(hrefs).toEqual(posts.map((p) => renderedHref(`/blog/${p.slug}/`)));
  });

  it("shows every post title", () => {
    render(<BlogIndex />);
    for (const p of posts) expect(screen.getByText(p.title)).toBeInTheDocument();
  });
});
