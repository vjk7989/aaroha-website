import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { SectionHeader } from "@/components/site/section-header";

describe("SectionHeader", () => {
  it("renders only an h2 with the title, no eyebrow line above it (ADR-16)", () => {
    const { container } = render(<SectionHeader title="Above a forest" />);
    const h2 = screen.getByRole("heading", { level: 2 });
    expect(h2).toHaveTextContent("Above a forest");
    // the h2 is the first element inside the root: nothing sits above the heading
    expect(container.firstElementChild!.firstElementChild).toBe(h2);
    expect(container.querySelector("span.rounded-full")).toBeNull();
  });

  it("renders exactly one heading", () => {
    render(<SectionHeader title="T" kicker="K" />);
    expect(screen.getAllByRole("heading")).toHaveLength(1);
  });

  it("renders the kicker when given", () => {
    render(<SectionHeader title="T" kicker="Slow evenings" />);
    expect(screen.getByText("Slow evenings").tagName).toBe("P");
  });

  it("renders no kicker element when absent", () => {
    const { container } = render(<SectionHeader title="T" />);
    expect(container.querySelector("p")).toBeNull();
  });

  it("renders no kicker element when kicker is an empty string", () => {
    const { container } = render(<SectionHeader title="T" kicker="" />);
    expect(container.querySelector("p")).toBeNull();
  });

  it("is left aligned by default (no centering classes)", () => {
    const { container } = render(<SectionHeader title="T" />);
    expect(container.firstElementChild).not.toHaveClass("text-center");
    expect(screen.getByRole("heading")).not.toHaveClass("mx-auto");
  });

  it('centers when align="center"', () => {
    const { container } = render(<SectionHeader title="T" align="center" />);
    expect(container.firstElementChild).toHaveClass("text-center");
    expect(screen.getByRole("heading")).toHaveClass("mx-auto");
  });

  it("puts no eyebrow above the heading when dark either (ADR-16)", () => {
    const { container } = render(<SectionHeader title="T" kicker="K" dark />);
    expect(container.firstElementChild!.firstElementChild!.tagName).toBe("H2");
    expect(container.textContent).toBe("TK");
  });

  it("does not force the title to uppercase (natural-case Cinzel, v2)", () => {
    render(<SectionHeader title="Aaroha, meaning ascent." />);
    const h2 = screen.getByRole("heading");
    expect(h2).not.toHaveClass("uppercase");
    expect(h2).toHaveClass("font-display", "font-normal");
    expect(h2.textContent).toBe("Aaroha, meaning ascent.");
  });

  it("uses olive (dark) text on light backgrounds by default", () => {
    render(<SectionHeader title="T" kicker="K" />);
    const h2 = screen.getByRole("heading");
    expect(h2).toHaveClass("text-olive");
    expect(h2).not.toHaveClass("text-white");
    expect(screen.getByText("K").className).toMatch(/\btext-olive/);
  });

  it("switches to light text classes when dark", () => {
    render(<SectionHeader title="T" kicker="K" dark />);
    const h2 = screen.getByRole("heading");
    expect(h2).toHaveClass("text-white");
    expect(h2).not.toHaveClass("text-olive");
    const kicker = screen.getByText("K");
    expect(kicker.className).toMatch(/\btext-white/);
    expect(kicker.className).not.toMatch(/\btext-olive/);
  });

  it("uses none of the old Nakshatra palette classes", () => {
    const { container } = render(<SectionHeader title="T" kicker="K" dark />);
    expect(container.innerHTML).not.toMatch(/\b(?:text|bg)-(?:clay|ink|sage|paper)\b/);
  });

  it("merges a custom className onto the root", () => {
    const { container } = render(<SectionHeader title="T" className="mb-10" />);
    expect(container.firstElementChild).toHaveClass("mb-10");
  });
});
