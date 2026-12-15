import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";

vi.mock("next/image", () => ({
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  default: ({ fill: _f, priority: _p, ...props }: Record<string, unknown>) => <img {...props} />,
}));

import { Logo, Monogram } from "@/components/site/logo";

function img(container: HTMLElement) {
  const el = container.querySelector("img");
  expect(el).not.toBeNull();
  return el as HTMLImageElement;
}

describe("Logo", () => {
  it('variant="dark" renders logo-dark.png with alt "Aaroha"', () => {
    render(<Logo variant="dark" />);
    const el = screen.getByRole("img", { name: "Aaroha" });
    expect(el.getAttribute("src")).toContain("logo-dark.png");
  });

  it('variant="light" renders logo-light.png', () => {
    render(<Logo variant="light" />);
    const el = screen.getByRole("img", { name: "Aaroha" });
    expect(el.getAttribute("src")).toContain("logo-light.png");
    expect(el.getAttribute("src")).not.toContain("logo-dark.png");
  });

  it("defaults to the dark variant", () => {
    const { container } = render(<Logo />);
    expect(img(container).getAttribute("src")).toContain("logo-dark.png");
  });

  it("merges a custom className", () => {
    const { container } = render(<Logo className="h-20" />);
    expect(img(container)).toHaveClass("h-20");
  });

  it("never says Nakshatra", () => {
    const { container } = render(<Logo />);
    expect(container.innerHTML).not.toMatch(/nakshatra/i);
  });
});

describe("Monogram", () => {
  it('tone="gold" picks monogram-gold.png', () => {
    const { container } = render(<Monogram tone="gold" />);
    expect(img(container).getAttribute("src")).toContain("monogram-gold.png");
  });

  it('tone="olive" picks monogram-olive.png', () => {
    const { container } = render(<Monogram tone="olive" />);
    const src = img(container).getAttribute("src");
    expect(src).toContain("monogram-olive.png");
    expect(src).not.toContain("monogram-gold.png");
  });

  it("defaults to gold and decorative", () => {
    const { container } = render(<Monogram />);
    const el = img(container);
    expect(el.getAttribute("src")).toContain("monogram-gold.png");
    expect(el).toHaveAttribute("alt", "");
  });

  it('decorative renders alt="" and is hidden from assistive tech', () => {
    const { container } = render(<Monogram decorative />);
    const el = img(container);
    expect(el).toHaveAttribute("alt", "");
    const hidden =
      el.getAttribute("aria-hidden") === "true" || el.getAttribute("role") === "presentation";
    expect(hidden).toBe(true);
    expect(screen.queryByRole("img", { name: "Aaroha" })).toBeNull();
  });

  it('decorative={false} exposes alt "Aaroha" and is not aria-hidden', () => {
    render(<Monogram decorative={false} />);
    const el = screen.getByRole("img", { name: "Aaroha" });
    expect(el).not.toHaveAttribute("aria-hidden", "true");
  });
});
