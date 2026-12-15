import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Logo, MarkFull } from "@/components/site/logo";

describe("Logo", () => {
  it("renders an inline svg mark that uses currentColor", () => {
    const { container } = render(<Logo />);
    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
    expect(svg!.innerHTML).toContain("currentColor");
    expect(svg).toHaveAttribute("aria-hidden", "true");
  });

  it("renders the NAKSHATRA wordmark by default", () => {
    render(<Logo />);
    expect(screen.getByText("NAKSHATRA")).toBeInTheDocument();
  });

  it("hides the wordmark when showWordmark is false but keeps the mark", () => {
    const { container } = render(<Logo showWordmark={false} />);
    expect(screen.queryByText("NAKSHATRA")).not.toBeInTheDocument();
    expect(container.querySelector("svg")).toBeInTheDocument();
  });

  it("shows the wordmark when showWordmark is explicitly true", () => {
    render(<Logo showWordmark />);
    expect(screen.getByText("NAKSHATRA")).toBeInTheDocument();
  });

  it("merges a custom className onto the root", () => {
    const { container } = render(<Logo className="text-cream custom-x" />);
    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveClass("custom-x");
    expect(root).toHaveClass("text-cream");
    expect(root).toHaveClass("inline-flex");
  });

  it("renders without a className", () => {
    const { container } = render(<Logo className={undefined} />);
    expect(container.firstElementChild).toHaveClass("inline-flex");
  });
});

describe("MarkFull", () => {
  it("renders an svg using currentColor", () => {
    const { container } = render(<MarkFull />);
    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
    expect(svg!.innerHTML).toContain("currentColor");
  });

  it("applies className to the svg", () => {
    const { container } = render(<MarkFull className="size-40" />);
    expect(container.querySelector("svg")).toHaveClass("size-40");
  });
});
