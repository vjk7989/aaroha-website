import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Pillars } from "@/components/site/pillars";

describe("Pillars", () => {
  it("renders 3 pillars in order with number, name and word", () => {
    const { container } = render(<Pillars />);
    const headings = screen.getAllByRole("heading", { level: 3 });
    expect(headings.map((h) => h.textContent)).toEqual(["Mind", "Body", "Soul"]);
    const expected = [
      ["01", "Mind", "Clarity"],
      ["02", "Body", "Vitality"],
      ["03", "Soul", "Spirit"],
    ];
    headings.forEach((h, i) => {
      const item = h.parentElement as HTMLElement;
      expect(item).toHaveTextContent(expected[i][0]);
      expect(item).toHaveTextContent(expected[i][2]);
    });
    const text = container.textContent ?? "";
    const order = ["01", "Mind", "Clarity", "02", "Body", "Vitality", "03", "Soul", "Spirit"].map((t) =>
      text.indexOf(t),
    );
    expect(order.every((pos) => pos >= 0)).toBe(true);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
  });

  it("renders no h1", () => {
    render(<Pillars />);
    expect(screen.queryByRole("heading", { level: 1 })).toBeNull();
  });
});
