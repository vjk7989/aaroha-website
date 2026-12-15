import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";

vi.mock("next/image", () => ({
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  default: ({ fill: _f, priority: _p, ...props }: Record<string, unknown>) => <img {...props} />,
}));

// The real posts all share one date, which cannot prove ordering. Use distinct dates,
// deliberately out of order, and more than 3 posts.
vi.mock("@/lib/blog", () => {
  const mk = (slug: string, date: string) => ({
    slug,
    title: `Title ${slug}`,
    description: `Description ${slug}`,
    date,
    readingMinutes: 4,
    image: `/images/${slug}.jpg`,
    imageAlt: `Alt ${slug}`,
  });
  return {
    posts: [
      mk("oldest", "2026-01-05"),
      mk("newest", "2026-12-01"),
      mk("middle", "2026-06-10"),
      mk("second", "2026-11-30"),
      mk("older", "2026-03-15"),
    ],
  };
});

import { JournalTeaser } from "@/components/site/journal-teaser";

// next/link strips a non-root trailing slash when __NEXT_TRAILING_SLASH is unset (vitest).
const renderedHref = (href: string) => href.replace(/(.)\/(?=[?#]|$)/, "$1");

function articleLinks() {
  return screen.getAllByRole("link").filter((a) => /^\/blog\/[^/]+\/?$/.test(a.getAttribute("href") ?? ""));
}

describe("JournalTeaser", () => {
  it('renders one h2 "Notes from the estate" with no "Journal" eyebrow (ADR-16)', () => {
    render(<JournalTeaser />);
    expect(screen.queryByText("Journal")).toBeNull();
    const h2s = screen.getAllByRole("heading", { level: 2 });
    expect(h2s).toHaveLength(1);
    expect(h2s[0]).toHaveTextContent("Notes from the estate");
    expect(screen.queryByRole("heading", { level: 1 })).toBeNull();
  });

  it("renders exactly 3 article cards", () => {
    render(<JournalTeaser />);
    expect(articleLinks()).toHaveLength(3);
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(3);
  });

  it("orders the cards newest first by date and drops the older ones", () => {
    render(<JournalTeaser />);
    expect(articleLinks().map((a) => a.getAttribute("href"))).toEqual([
      renderedHref("/blog/newest/"),
      renderedHref("/blog/second/"),
      renderedHref("/blog/middle/"),
    ]);
    expect(screen.queryByText("Title oldest")).toBeNull();
    expect(screen.queryByText("Title older")).toBeNull();
  });

  it("does not mutate the shared posts array when sorting", async () => {
    render(<JournalTeaser />);
    const { posts } = await import("@/lib/blog");
    expect(posts.map((p) => p.slug)).toEqual(["oldest", "newest", "middle", "second", "older"]);
  });

  it('links "Read the journal" to /blog/', () => {
    render(<JournalTeaser />);
    expect(screen.getByRole("link", { name: /read the journal/i })).toHaveAttribute(
      "href",
      renderedHref("/blog/"),
    );
  });

  it("renders only the 3 cards and the journal link", () => {
    render(<JournalTeaser />);
    expect(screen.getAllByRole("link")).toHaveLength(4);
  });

  it("gives every card image its alt", () => {
    render(<JournalTeaser />);
    for (const s of ["newest", "second", "middle"]) {
      expect(screen.getByRole("img", { name: `Alt ${s}` })).toBeInTheDocument();
    }
  });
});
