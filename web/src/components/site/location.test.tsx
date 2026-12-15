import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { Location } from "@/components/site/location";

function headingLevels(container: HTMLElement) {
  return Array.from(container.querySelectorAll("h1,h2,h3,h4,h5,h6")).map((h) =>
    Number(h.tagName[1]),
  );
}

const expected = [
  { time: "~40 min", place: "BLR International Airport" },
  { time: "~30 min", place: "Nandi Hills viewpoint" },
  { time: "~35 min", place: "Skandagiri trek base" },
  { time: "~1.5 hr", place: "Central Bengaluru" },
];

describe("Location", () => {
  it('renders a section with id="location"', () => {
    const { container } = render(<Location />);
    expect(container.querySelector("section")).toHaveAttribute("id", "location");
  });

  it("renders the h2", () => {
    render(<Location />);
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      "Muddenahalli, Nandi Hills",
    );
  });

  it("renders exactly 4 route rows in order", () => {
    render(<Location />);
    const rows = screen.getAllByRole("listitem");
    expect(rows).toHaveLength(4);
    rows.forEach((row, i) => {
      const r = within(row);
      expect(r.getByText(expected[i].time)).toBeInTheDocument();
      expect(r.getByText(expected[i].place)).toBeInTheDocument();
    });
  });

  it("has exactly one h2 and no h1", () => {
    render(<Location />);
    expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(1);
    expect(screen.queryByRole("heading", { level: 1 })).toBeNull();
  });

  it("orders headings without skipping levels, starting at h2", () => {
    const { container } = render(<Location />);
    const levels = headingLevels(container);
    expect(levels[0]).toBe(2);
    for (let i = 1; i < levels.length; i++) {
      expect(levels[i]).toBeLessThanOrEqual(levels[i - 1] + 1);
    }
  });
});
