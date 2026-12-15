import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";

vi.mock("next/image", () => ({
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  default: ({ fill: _f, priority: _p, ...props }: Record<string, unknown>) => <img {...props} />,
}));

import { Hero } from "@/components/site/hero";

describe("Hero", () => {
  it("renders exactly one h1 with the headline", () => {
    render(<Hero />);
    const h1s = screen.getAllByRole("heading", { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent("A wellness retreat under a hill of stars");
  });

  it("renders the eyebrow and kicker", () => {
    render(<Hero />);
    expect(screen.getByText("Muddenahalli · Nandi Hills")).toBeInTheDocument();
    expect(screen.getByText("Mind · Body · Soul")).toBeInTheDocument();
  });

  it('links "Check availability" to "/#book"', () => {
    render(<Hero />);
    expect(screen.getByRole("link", { name: /check availability/i })).toHaveAttribute("href", "/#book");
  });

  it('links "Explore the retreat" to the retreat section', () => {
    render(<Hero />);
    const href = screen.getByRole("link", { name: /explore the retreat/i }).getAttribute("href");
    expect(["#retreat", "/#retreat"]).toContain(href);
  });

  it("renders the image with non-empty alt text", () => {
    render(<Hero />);
    const img = screen.getByRole("img");
    expect(img.getAttribute("alt")?.trim()).toBeTruthy();
  });
});
