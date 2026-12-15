import { describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";

vi.mock("next/image", () => ({
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  default: ({ fill: _f, priority: _p, ...props }: Record<string, unknown>) => <img {...props} />,
}));

import { Spaces } from "@/components/site/spaces";

// next/link strips a non-root trailing slash when __NEXT_TRAILING_SLASH is unset (vitest).
const renderedHref = (href: string) => href.replace(/(.)\/(?=[?#]|$)/, "$1");

const expected = [
  { tag: "Hall for 50", title: "The hall", image: "/images/hall.jpg" },
  { tag: "Open lawn", title: "The lush lawn", image: "/images/lawn-gathering.jpg" },
  { tag: "Poolside", title: "The swimming pool", image: "/images/pool.jpg" },
  { tag: "Sunset view", title: "The terrace machan", image: "/images/terrace-machan.jpg" },
  { tag: "3 en-suite", title: "The bedrooms", image: "/images/bedroom-loft.jpg" },
  { tag: "Courtyard", title: "The courtyard", image: "/images/courtyard-tree.jpg" },
];

describe("Spaces", () => {
  it('renders a section with id="estate"', () => {
    const { container } = render(<Spaces />);
    expect(container.querySelector("section")).toHaveAttribute("id", "estate");
  });

  it('renders one h2 "Everything within the gate." with no "The estate" eyebrow (ADR-16)', () => {
    render(<Spaces />);
    expect(screen.queryByText("The estate")).toBeNull();
    const h2s = screen.getAllByRole("heading", { level: 2 });
    expect(h2s).toHaveLength(1);
    expect(h2s[0]).toHaveTextContent("Everything within the gate.");
    expect(screen.queryByRole("heading", { level: 1 })).toBeNull();
  });

  it("renders exactly 6 cards, each with tag, h3 title and image", () => {
    render(<Spaces />);
    const cards = screen.getAllByRole("article");
    expect(cards).toHaveLength(6);
    cards.forEach((card, i) => {
      const e = expected[i];
      expect(within(card).getByText(e.tag)).toBeInTheDocument();
      expect(within(card).getByRole("heading", { level: 3 })).toHaveTextContent(e.title);
      const img = within(card).getByRole("img");
      expect(img.getAttribute("alt")?.trim()).toBeTruthy();
      expect(img.getAttribute("alt")).toContain(e.title);
      expect(img.getAttribute("src")).toMatch(new RegExp(`${e.image.replace(/[.]/g, "\\.")}$`));
    });
  });

  it("gives every image a unique alt", () => {
    render(<Spaces />);
    const alts = screen.getAllByRole("img").map((i) => i.getAttribute("alt"));
    expect(new Set(alts).size).toBe(6);
  });

  it('links "View the gallery" to /gallery/ and has no other links', () => {
    render(<Spaces />);
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveTextContent("View the gallery");
    expect(links[0]).toHaveAttribute("href", renderedHref("/gallery/"));
  });

  it("uses rounded image cards", () => {
    render(<Spaces />);
    screen.getAllByRole("img").forEach((img) => {
      expect(img.parentElement).toHaveClass("rounded-[20px]", "overflow-hidden");
    });
  });
});
