import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { SectionHeader } from "@/components/site/section-header";

describe("SectionHeader", () => {
  it("renders the eyebrow and an h2 with the title", () => {
    render(<SectionHeader eyebrow="The setting" title="Above a forest" />);
    expect(screen.getByText("The setting")).toBeInTheDocument();
    const h2 = screen.getByRole("heading", { level: 2 });
    expect(h2).toHaveTextContent("Above a forest");
  });

  it("renders exactly one heading", () => {
    render(<SectionHeader eyebrow="E" title="T" kicker="K" />);
    expect(screen.getAllByRole("heading")).toHaveLength(1);
  });

  it("renders the kicker when given", () => {
    render(<SectionHeader eyebrow="E" title="T" kicker="Slow evenings" />);
    expect(screen.getByText("Slow evenings").tagName).toBe("P");
  });

  it("renders no kicker element when absent", () => {
    const { container } = render(<SectionHeader eyebrow="E" title="T" />);
    expect(container.querySelector("p")).toBeNull();
  });

  it("renders no kicker element when kicker is an empty string", () => {
    const { container } = render(<SectionHeader eyebrow="E" title="T" kicker="" />);
    expect(container.querySelector("p")).toBeNull();
  });

  it("is left aligned by default (no centering classes)", () => {
    const { container } = render(<SectionHeader eyebrow="E" title="T" />);
    expect(container.firstElementChild).not.toHaveClass("text-center");
    expect(screen.getByRole("heading")).not.toHaveClass("mx-auto");
  });

  it('centers when align="center"', () => {
    const { container } = render(<SectionHeader eyebrow="Eyebrow" title="T" align="center" />);
    expect(container.firstElementChild).toHaveClass("text-center");
    expect(screen.getByRole("heading")).toHaveClass("mx-auto");
    expect(screen.getByText("Eyebrow")).toHaveClass("justify-center");
  });

  it("renders the eyebrow with a small gold dot and olive/70 text (v2)", () => {
    render(<SectionHeader eyebrow="Eyebrow" title="T" />);
    const eyebrow = screen.getByText("Eyebrow");
    expect(eyebrow).toHaveClass("text-olive/70");
    expect(eyebrow).not.toHaveClass("text-gold");
    const dot = eyebrow.querySelector("span");
    expect(dot).not.toBeNull();
    expect(dot).toHaveClass("size-1.5", "rounded-full", "bg-gold");
    expect(dot!.textContent).toBe("");
  });

  it("uses white/80 eyebrow text when dark", () => {
    render(<SectionHeader eyebrow="Eyebrow" title="T" dark />);
    expect(screen.getByText("Eyebrow")).toHaveClass("text-white/80");
  });

  it("does not force the title to uppercase (natural-case Cinzel, v2)", () => {
    render(<SectionHeader eyebrow="E" title="Aaroha, meaning ascent." />);
    const h2 = screen.getByRole("heading");
    expect(h2).not.toHaveClass("uppercase");
    expect(h2).toHaveClass("font-display", "font-normal");
    expect(h2.textContent).toBe("Aaroha, meaning ascent.");
  });

  it("uses olive (dark) text on light backgrounds by default", () => {
    render(<SectionHeader eyebrow="Eyebrow" title="T" kicker="K" />);
    const h2 = screen.getByRole("heading");
    expect(h2).toHaveClass("text-olive");
    expect(h2).not.toHaveClass("text-white");
    expect(screen.getByText("K").className).toMatch(/\btext-olive/);
  });

  it("switches to light text classes when dark", () => {
    render(<SectionHeader eyebrow="Eyebrow" title="T" kicker="K" dark />);
    const h2 = screen.getByRole("heading");
    expect(h2).toHaveClass("text-white");
    expect(h2).not.toHaveClass("text-olive");
    const kicker = screen.getByText("K");
    expect(kicker.className).toMatch(/\btext-white/);
    expect(kicker.className).not.toMatch(/\btext-olive/);
  });

  it("uses none of the old Nakshatra palette classes", () => {
    const { container } = render(<SectionHeader eyebrow="E" title="T" kicker="K" dark />);
    expect(container.innerHTML).not.toMatch(/\b(?:text|bg)-(?:clay|ink|sage|paper)\b/);
  });

  it("merges a custom className onto the root", () => {
    const { container } = render(<SectionHeader eyebrow="E" title="T" className="mb-10" />);
    expect(container.firstElementChild).toHaveClass("mb-10");
  });
});
