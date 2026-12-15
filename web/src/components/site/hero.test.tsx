import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";

vi.mock("next/image", () => ({
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  default: ({ fill: _f, priority: _p, ...props }: Record<string, unknown>) => <img {...props} />,
}));

import { Hero } from "@/components/site/hero";

describe("Hero", () => {
  it("renders exactly one h1 with the headline (text as authored, CSS may uppercase)", () => {
    render(<Hero />);
    const h1s = screen.getAllByRole("heading", { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0].textContent?.trim()).toMatch(/^an ascent into togetherness$/i);
  });

  it('renders the eyebrow "Anekal · Bengaluru"', () => {
    render(<Hero />);
    expect(screen.getByText(/Anekal\s*·\s*Bengaluru/)).toBeInTheDocument();
  });

  it('renders the sub line mentioning "22,000 sq. ft."', () => {
    render(<Hero />);
    const sub = screen.getByText(/22,000 sq\. ft\./);
    expect(sub.tagName).toBe("P");
  });

  it('links "Plan your occasion" to "/#book"', () => {
    render(<Hero />);
    expect(screen.getByRole("link", { name: /plan your occasion/i })).toHaveAttribute("href", "/#book");
  });

  it("links the secondary CTA to the estate section", () => {
    render(<Hero />);
    const href = screen.getByRole("link", { name: /explore the estate/i }).getAttribute("href");
    expect(["#estate", "/#estate"]).toContain(href);
  });

  it("shows the light Aaroha logo", () => {
    render(<Hero />);
    const logo = screen.getByRole("img", { name: "Aaroha" });
    expect(logo.getAttribute("src")).toContain("logo-light.png");
  });

  it("keeps the background image decorative", () => {
    const { container } = render(<Hero />);
    const bg = Array.from(container.querySelectorAll("img")).find((i) =>
      i.getAttribute("src")?.includes("/images/"),
    );
    expect(bg).toBeDefined();
    expect(bg).toHaveAttribute("alt", "");
  });

  it("contains no Nakshatra text", () => {
    const { container } = render(<Hero />);
    expect(container.innerHTML).not.toMatch(/nakshatra/i);
  });
});
