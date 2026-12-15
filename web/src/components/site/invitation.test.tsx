import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Invitation } from "@/components/site/invitation";

// accept either a straight or a curly apostrophe
const normalise = (s: string | null | undefined) => (s ?? "").replace(/[‘’]/g, "'").trim();

describe("Invitation", () => {
  it('renders one h2 "Whatever you\'re marking, ascend here."', () => {
    render(<Invitation />);
    const h2s = screen.getAllByRole("heading", { level: 2 });
    expect(h2s).toHaveLength(1);
    expect(normalise(h2s[0].textContent)).toBe("Whatever you're marking, ascend here.");
  });

  it("renders 7 non-empty, distinct occasion chips", () => {
    const { container } = render(<Invitation />);
    const chips = Array.from(container.querySelectorAll("ul > li")).map((li) => li.textContent?.trim());
    expect(chips).toHaveLength(7);
    chips.forEach((c) => expect(c).toBeTruthy());
    expect(new Set(chips).size).toBe(7);
  });

  it("shows the stats 24 hrs, 8 hrs, 50", () => {
    const { container } = render(<Invitation />);
    const values = Array.from(container.querySelectorAll("dd")).map((d) => d.textContent?.trim());
    expect(values).toEqual(["24 hrs", "8 hrs", "50"]);
  });

  it("uses the dark (light-text) header on the olive band", () => {
    render(<Invitation />);
    expect(screen.getByRole("heading", { level: 2 })).toHaveClass("text-white");
  });

  it("contains no Nakshatra text", () => {
    const { container } = render(<Invitation />);
    expect(container.innerHTML).not.toMatch(/nakshatra/i);
  });
});
