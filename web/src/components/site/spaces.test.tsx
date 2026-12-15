import { describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";

vi.mock("next/image", () => ({
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  default: ({ fill: _f, priority: _p, ...props }: Record<string, unknown>) => <img {...props} />,
}));

import { Spaces } from "@/components/site/spaces";

const titles = ["Open living & dining", "Master suite", "Glass conservatory", "Central atrium"];

describe("Spaces", () => {
  it('has id="spaces"', () => {
    const { container } = render(<Spaces />);
    expect(container.querySelector("section")).toHaveAttribute("id", "spaces");
  });

  it("renders 4 cards in order, each with an h3 title and an image with non-empty alt", () => {
    render(<Spaces />);
    const cards = screen.getAllByRole("article");
    expect(cards).toHaveLength(4);
    cards.forEach((card, i) => {
      expect(within(card).getByRole("heading", { level: 3 })).toHaveTextContent(titles[i]);
      const img = within(card).getByRole("img");
      expect(img.getAttribute("alt")?.trim()).toBeTruthy();
    });
  });

  it('renders a "Book a stay" link to "/#book"', () => {
    render(<Spaces />);
    expect(screen.getByRole("link", { name: /book a stay/i })).toHaveAttribute("href", "/#book");
  });

  it("renders no h1", () => {
    render(<Spaces />);
    expect(screen.queryByRole("heading", { level: 1 })).toBeNull();
  });
});
