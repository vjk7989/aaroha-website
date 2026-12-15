import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Numbers } from "@/components/site/numbers";

const stats = [
  ["22,000", /sq ft built & open/i],
  ["50", /guests seated in the hall/i],
  ["3", /en-suite bedrooms/i],
  ["180°", /forest & sunset facing/i],
] as const;

describe("Numbers", () => {
  it('renders a section with id="numbers"', () => {
    const { container } = render(<Numbers />);
    expect(container.querySelector("section")).toHaveAttribute("id", "numbers");
  });

  it('"The estate in numbers" is only the sr-only h2, not a visible eyebrow; no gold dot (ADR-16)', () => {
    const { container } = render(<Numbers />);
    const matches = screen.getAllByText("The estate in numbers");
    expect(matches).toHaveLength(1);
    expect(matches[0].tagName).toBe("H2");
    expect(matches[0]).toHaveClass("sr-only");
    expect(container.querySelector("span.bg-gold.rounded-full")).toBeNull();
  });

  it("renders the intro paragraph", () => {
    render(<Numbers />);
    expect(screen.getByText(/Half an acre at the southern edge of Bengaluru/)).toBeInTheDocument();
  });

  it("renders exactly 4 stats, in order, each value paired with its label", () => {
    const { container } = render(<Numbers />);
    const values = Array.from(container.querySelectorAll("dd")).map((d) => d.textContent?.trim());
    const labels = Array.from(container.querySelectorAll("dt")).map((d) => d.textContent?.trim() ?? "");
    expect(values).toEqual(stats.map(([v]) => v));
    expect(labels).toHaveLength(4);
    labels.forEach((l, i) => expect(l).toMatch(stats[i][1]));
  });

  it("keeps each value and label in the same stat card", () => {
    const { container } = render(<Numbers />);
    const cards = Array.from(container.querySelectorAll("dl > div"));
    expect(cards).toHaveLength(4);
    cards.forEach((card, i) => {
      expect(card.querySelector("dd")?.textContent?.trim()).toBe(stats[i][0]);
      expect(card.querySelector("dt")?.textContent).toMatch(stats[i][1]);
      expect(card).toHaveClass("bg-cream", "rounded-[20px]");
    });
  });

  it("renders no headings (h1 stays unique on the page) and no links", () => {
    render(<Numbers />);
    expect(screen.queryByRole("heading", { level: 1 })).toBeNull();
    expect(screen.queryAllByRole("link")).toHaveLength(0);
  });
});
