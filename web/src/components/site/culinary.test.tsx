import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { Culinary } from "@/components/site/culinary";

function card(tag: string) {
  const article = screen
    .getAllByRole("article")
    .find((a) => a.querySelector("span")?.textContent === tag);
  expect(article, `no card tagged ${tag}`).toBeDefined();
  return article as HTMLElement;
}

describe("Culinary", () => {
  it('renders a section with id="culinary"', () => {
    const { container } = render(<Culinary />);
    expect(container.querySelector("section")).toHaveAttribute("id", "culinary");
  });

  it("renders one h2", () => {
    render(<Culinary />);
    expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(1);
  });

  it("renders exactly two cards, South then North", () => {
    render(<Culinary />);
    const tags = screen.getAllByRole("article").map((a) => a.querySelector("span")?.textContent);
    expect(tags).toEqual(["South", "North"]);
  });

  it("lists the live dosa & idli counters on the South card", () => {
    render(<Culinary />);
    const south = card("South");
    expect(within(south).getByText("Live dosa & idli counters")).toBeInTheDocument();
    expect(within(south).queryByText("Live tandoor grill station")).toBeNull();
  });

  it("lists the live tandoor grill station on the North card", () => {
    render(<Culinary />);
    const north = card("North");
    expect(within(north).getByText("Live tandoor grill station")).toBeInTheDocument();
    expect(within(north).queryByText("Live dosa & idli counters")).toBeNull();
  });

  it("gives each card an h3 title and non-empty items", () => {
    render(<Culinary />);
    for (const a of screen.getAllByRole("article")) {
      expect(within(a).getByRole("heading", { level: 3 }).textContent?.trim()).not.toBe("");
      const lis = within(a).getAllByRole("listitem");
      expect(lis.length).toBeGreaterThan(0);
      lis.forEach((li) => expect((li.textContent ?? "").trim()).not.toBe(""));
    }
  });

  it("renders the kitchenette note outside the cards", () => {
    render(<Culinary />);
    const note = screen.getByText(/kitchenette/i);
    expect(note.tagName).toBe("P");
    expect(note.closest("article")).toBeNull();
  });
});
