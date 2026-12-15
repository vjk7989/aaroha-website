import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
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

  it('contains the "Book a stay" button, above the WhatsApp link', () => {
    const { container } = render(<FloatingActions />);
    const root = container.firstElementChild as HTMLElement;
    const book = screen.getByRole("button", { name: "Book a stay" });
    const wa = screen.getByRole("link", { name: "Chat with us on WhatsApp" });
    expect(root).toContainElement(book);
    expect(book.compareDocumentPosition(wa) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("renders exactly the two actions and no dialog until clicked", () => {
    render(<FloatingActions />);
    expect(screen.getAllByRole("link")).toHaveLength(1);
    expect(screen.getAllByRole("button")).toHaveLength(1);
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("the Book button opens the 'Plan your occasion' dialog", async () => {
    const user = userEvent.setup();
    render(<FloatingActions />);
    await user.click(screen.getByRole("button", { name: "Book a stay" }));
    expect(await screen.findByRole("dialog", { name: "Plan your occasion" })).toBeInTheDocument();
  });

  // ADR-18: sits above the mobile tab bar (4rem bar + 1rem gap + safe area), 24px from the bottom from md.
  it("sits above the mobile tab bar and drops to bottom-6 from md", () => {
    const { container } = render(<FloatingActions />);
    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveClass("bottom-[calc(5rem+env(safe-area-inset-bottom))]", "md:bottom-6");
    expect(root).not.toHaveClass("bottom-4");
    expect(root).not.toHaveClass("bottom-6");
  });

  it("stays below the tab bar in stacking order (z-40 < the bar's z-50)", () => {
    const { container } = render(<FloatingActions />);
    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveClass("z-40");
  });
});
