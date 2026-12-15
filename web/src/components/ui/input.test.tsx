import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Input } from "@/components/ui/input";

// ADR-18: form inputs were 32px; the default is now a 44px tap target.
describe("Input (ADR-18 tap target)", () => {
  it("defaults to h-11 (44px), not the old h-8", () => {
    render(<Input aria-label="Name" />);
    const input = screen.getByRole("textbox", { name: "Name" });
    expect(input).toHaveClass("h-11");
    expect(input).not.toHaveClass("h-8");
  });

  it("keeps data-slot and forwards type and props", () => {
    render(<Input type="email" aria-label="Email" placeholder="you@example.com" />);
    const input = screen.getByRole("textbox", { name: "Email" });
    expect(input).toHaveAttribute("data-slot", "input");
    expect(input).toHaveAttribute("type", "email");
    expect(input).toHaveAttribute("placeholder", "you@example.com");
  });

  it("lets a caller className override the height (tailwind-merge)", () => {
    render(<Input aria-label="Tall" className="h-14" />);
    const input = screen.getByRole("textbox", { name: "Tall" });
    expect(input).toHaveClass("h-14");
    expect(input).not.toHaveClass("h-11");
  });

  it("keeps h-11 when given an unrelated className", () => {
    render(<Input aria-label="Wide" className="w-1/2" />);
    expect(screen.getByRole("textbox", { name: "Wide" })).toHaveClass("h-11", "w-1/2");
  });
});
