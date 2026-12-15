import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { Experiences } from "@/components/site/experiences";

function headingLevels(container: HTMLElement) {
  return Array.from(container.querySelectorAll("h1,h2,h3,h4,h5,h6")).map((h) =>
    Number(h.tagName[1]),
  );
}

const expected = [
  { n: "01", tag: "Nature", title: "Hill & trail" },
  { n: "02", tag: "Rejuvenation", title: "Mini spa" },
  { n: "03", tag: "Meditation", title: "Stillness & sky" },
  { n: "04", tag: "Revitals", title: "Mind & body" },
  { n: "05", tag: "Community", title: "Clubhouse" },
  { n: "06", tag: "Nourishment", title: "Healing kitchen" },
];

describe("Experiences", () => {
  it('renders a section with id="experiences"', () => {
    const { container } = render(<Experiences />);
    expect(container.querySelector("section")).toHaveAttribute("id", "experiences");
  });

  it("renders the h2 and kicker", () => {
    render(<Experiences />);
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      "Your journey to inner peace",
    );
    expect(screen.getByText("Six ways to switch off")).toBeInTheDocument();
  });

  it("renders exactly 6 cards", () => {
    render(<Experiences />);
    expect(screen.getAllByRole("article")).toHaveLength(6);
  });

  it("numbers cards 01-06 in order with matching category and h3 title", () => {
    render(<Experiences />);
    const cards = screen.getAllByRole("article");
    cards.forEach((card, i) => {
      const c = within(card);
      expect(c.getByText(expected[i].n)).toBeInTheDocument();
      expect(c.getByText(expected[i].tag)).toBeInTheDocument();
      expect(c.getByRole("heading", { level: 3 })).toHaveTextContent(expected[i].title);
    });
  });

  it("lists h3 titles in the exact order", () => {
    render(<Experiences />);
    expect(
      screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent?.trim()),
    ).toEqual(expected.map((e) => e.title));
  });

  it('renders a "Plan your stay" link to /#book', () => {
    render(<Experiences />);
    const link = screen.getByRole("link", { name: /Plan your stay/ });
    expect(link).toHaveAttribute("href", "/#book");
  });

  it("has exactly one h2 and no h1", () => {
    render(<Experiences />);
    expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(1);
    expect(screen.queryByRole("heading", { level: 1 })).toBeNull();
  });

  it("orders headings without skipping levels, starting at h2", () => {
    const { container } = render(<Experiences />);
    const levels = headingLevels(container);
    expect(levels[0]).toBe(2);
    for (let i = 1; i < levels.length; i++) {
      expect(levels[i]).toBeLessThanOrEqual(levels[i - 1] + 1);
    }
  });
});
