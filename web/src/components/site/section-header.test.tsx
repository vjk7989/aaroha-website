import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { SectionHeader } from "@/components/site/section-header";

describe("SectionHeader", () => {
  it("renders the eyebrow and an h2 with the title", () => {
    render(<SectionHeader eyebrow="The Retreat" title="Under the stars" />);
    expect(screen.getByText("The Retreat")).toBeInTheDocument();
    const h2 = screen.getByRole("heading", { level: 2 });
    expect(h2).toHaveTextContent("Under the stars");
  });

  it("renders exactly one heading", () => {
    render(<SectionHeader eyebrow="E" title="T" kicker="K" />);
    expect(screen.getAllByRole("heading")).toHaveLength(1);
  });

  it("renders the kicker when given", () => {
    render(<SectionHeader eyebrow="E" title="T" kicker="Slow mornings" />);
    const kicker = screen.getByText("Slow mornings");
    expect(kicker.tagName).toBe("P");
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
    const root = container.firstElementChild as HTMLElement;
    expect(root).not.toHaveClass("text-center");
    expect(screen.getByRole("heading")).not.toHaveClass("mx-auto");
  });

  it('centers when align="center"', () => {
    const { container } = render(<SectionHeader eyebrow="Eyebrow" title="T" align="center" />);
    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveClass("text-center");
    expect(screen.getByRole("heading")).toHaveClass("mx-auto");
    expect(screen.getByText("Eyebrow")).toHaveClass("justify-center");
  });

  it("uses light-background colours by default", () => {
    render(<SectionHeader eyebrow="Eyebrow" title="T" kicker="K" />);
    expect(screen.getByText("Eyebrow")).toHaveClass("text-clay");
    expect(screen.getByRole("heading")).toHaveClass("text-ink");
    expect(screen.getByText("K")).toHaveClass("text-ink-soft");
  });

  it("switches colour classes when dark", () => {
    render(<SectionHeader eyebrow="Eyebrow" title="T" kicker="K" dark />);
    const eyebrow = screen.getByText("Eyebrow");
    const h2 = screen.getByRole("heading");
    expect(eyebrow).toHaveClass("text-gold");
    expect(eyebrow).not.toHaveClass("text-clay");
    expect(h2).toHaveClass("text-cream");
    expect(h2).not.toHaveClass("text-ink");
    expect(screen.getByText("K")).toHaveClass("text-cream/80");
  });

  it("merges a custom className onto the root", () => {
    const { container } = render(<SectionHeader eyebrow="E" title="T" className="mb-10" />);
    expect(container.firstElementChild).toHaveClass("mb-10");
  });
});
