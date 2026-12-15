import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Essence } from "@/components/site/essence";

function headingLevels(container: HTMLElement) {
  return Array.from(container.querySelectorAll("h1,h2,h3,h4,h5,h6")).map((h) =>
    Number(h.tagName[1]),
  );
}

const expected = [
  { n: "01", label: "Voice", title: "Grounded" },
  { n: "02", label: "Feel", title: "Tactile luxe" },
  { n: "03", label: "Promise", title: "Wholeness" },
];

describe("Essence", () => {
  it("renders the h2", () => {
    render(<Essence />);
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      "Stillness, under a hill of stars.",
    );
  });

  it("renders exactly 3 items with h3 titles in order", () => {
    render(<Essence />);
    expect(
      screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent?.trim()),
    ).toEqual(expected.map((e) => e.title));
  });

  it("pairs each item with its number and label", () => {
    render(<Essence />);
    const h3s = screen.getAllByRole("heading", { level: 3 });
    h3s.forEach((h3, i) => {
      const item = h3.parentElement as HTMLElement;
      expect(item).toHaveTextContent(expected[i].n);
      expect(item).toHaveTextContent(expected[i].label);
    });
  });

  it("renders the labels Voice, Feel, Promise", () => {
    render(<Essence />);
    for (const e of expected) {
      expect(screen.getByText(e.label)).toBeInTheDocument();
    }
  });

  it("has exactly one h2 and no h1", () => {
    render(<Essence />);
    expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(1);
    expect(screen.queryByRole("heading", { level: 1 })).toBeNull();
  });

  it("orders headings without skipping levels, starting at h2", () => {
    const { container } = render(<Essence />);
    const levels = headingLevels(container);
    expect(levels[0]).toBe(2);
    for (let i = 1; i < levels.length; i++) {
      expect(levels[i]).toBeLessThanOrEqual(levels[i - 1] + 1);
    }
  });
});
