import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { FloatingActions } from "@/components/site/floating-actions";

describe("FloatingActions", () => {
  it("renders a fixed-position root container", () => {
    const { container } = render(<FloatingActions />);
    const root = container.firstElementChild as HTMLElement;
    expect(root).not.toBeNull();
    expect(root).toHaveClass("fixed");
  });

  it("contains the WhatsApp link", () => {
    const { container } = render(<FloatingActions />);
    const root = container.firstElementChild as HTMLElement;
    const link = screen.getByRole("link", { name: "Chat with us on WhatsApp" });
    expect(root).toContainElement(link);
    expect(link.getAttribute("href")!.startsWith("https://wa.me/919742722000")).toBe(true);
  });

  it("renders only the WhatsApp action", () => {
    render(<FloatingActions />);
    expect(screen.getAllByRole("link")).toHaveLength(1);
  });
});
