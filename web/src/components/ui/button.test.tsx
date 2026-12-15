import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button, buttonVariants } from "@/components/ui/button";

describe("Button (layout v2 variants)", () => {
  it("defaults to the olive variant with white text", () => {
    render(<Button>Go</Button>);
    const b = screen.getByRole("button", { name: "Go" });
    expect(b).toHaveAttribute("data-variant", "default");
    expect(b).toHaveAttribute("data-size", "default");
    expect(b).toHaveClass("bg-olive", "text-white");
  });

  it("does not use gold as the default button colour", () => {
    render(<Button>Go</Button>);
    expect(screen.getByRole("button").className).not.toMatch(/\bbg-gold\b/);
  });

  it('renders the "light" variant as a white button with olive text', () => {
    render(<Button variant="light">L</Button>);
    const b = screen.getByRole("button");
    expect(b).toHaveAttribute("data-variant", "light");
    expect(b).toHaveClass("bg-white", "text-olive");
    expect(b).not.toHaveClass("bg-olive");
  });

  it('renders the "glass" variant as solid translucent kaala/45 with a white/15 border and no blur (ADR-16)', () => {
    render(<Button variant="glass">G</Button>);
    const b = screen.getByRole("button");
    expect(b).toHaveAttribute("data-variant", "glass");
    expect(b).toHaveClass("bg-kaala/45", "border-white/15", "text-white");
    expect(b.className).not.toMatch(/backdrop-blur/);
  });

  it('renders the "pill" size fully rounded at 13px medium', () => {
    render(<Button size="pill">P</Button>);
    const b = screen.getByRole("button");
    expect(b).toHaveAttribute("data-size", "pill");
    expect(b).toHaveClass("rounded-full", "text-[13px]", "font-medium");
    // the pill's rounded-full must win over the base rounded-lg after merging
    expect(b).not.toHaveClass("rounded-lg");
  });

  it("does not force uppercase on any v2 variant", () => {
    for (const variant of ["default", "light", "glass", "outline"] as const) {
      expect(buttonVariants({ variant, size: "pill" })).not.toMatch(/\buppercase\b/);
    }
  });

  it("renders its child as the element with asChild (link pill)", () => {
    render(
      <Button asChild size="pill" variant="light">
        <a href="https://wa.me/919742722000">Plan your occasion</a>
      </Button>,
    );
    const link = screen.getByRole("link", { name: "Plan your occasion" });
    expect(link).toHaveAttribute("href", "https://wa.me/919742722000");
    expect(link).toHaveClass("rounded-full", "bg-white");
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("merges a custom className", () => {
    render(<Button className="mt-8">X</Button>);
    expect(screen.getByRole("button")).toHaveClass("mt-8", "bg-olive");
  });

  it("does not fire onClick when disabled", async () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        D
      </Button>,
    );
    await userEvent.setup().click(screen.getByRole("button"));
    expect(onClick).not.toHaveBeenCalled();
  });
});
