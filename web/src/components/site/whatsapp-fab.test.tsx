import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { WhatsAppFab } from "@/components/site/whatsapp-fab";

describe("WhatsAppFab", () => {
  it('renders a link named "Chat with us on WhatsApp"', () => {
    render(<WhatsAppFab />);
    expect(screen.getByRole("link", { name: "Chat with us on WhatsApp" })).toBeInTheDocument();
  });

  it("renders exactly one link", () => {
    render(<WhatsAppFab />);
    expect(screen.getAllByRole("link")).toHaveLength(1);
  });

  it("links to wa.me with the number and a prefilled text", () => {
    render(<WhatsAppFab />);
    const href = screen.getByRole("link", { name: "Chat with us on WhatsApp" }).getAttribute("href")!;
    expect(href.startsWith("https://wa.me/919742722000")).toBe(true);
    const url = new URL(href);
    expect(url.origin + url.pathname).toBe("https://wa.me/919742722000");
    const text = url.searchParams.get("text");
    expect(text).not.toBeNull();
    expect(text!.trim().length).toBeGreaterThan(0);
    expect([...url.searchParams.keys()]).toEqual(["text"]);
    expect(href).not.toContain("+");
  });

  it('the prefilled text mentions "Aaroha" and not Nakshatra', () => {
    render(<WhatsAppFab />);
    const href = screen.getByRole("link", { name: "Chat with us on WhatsApp" }).getAttribute("href")!;
    const text = new URL(href).searchParams.get("text")!;
    expect(text).toContain("Aaroha");
    expect(text).not.toMatch(/nakshatra/i);
  });

  it('opens in a new tab with rel "noopener" and "noreferrer"', () => {
    render(<WhatsAppFab />);
    const link = screen.getByRole("link", { name: "Chat with us on WhatsApp" });
    expect(link).toHaveAttribute("target", "_blank");
    const rel = (link.getAttribute("rel") ?? "").split(/\s+/);
    expect(rel).toContain("noopener");
    expect(rel).toContain("noreferrer");
  });

  it("renders a decorative svg icon inside the link", () => {
    render(<WhatsAppFab />);
    const link = screen.getByRole("link", { name: "Chat with us on WhatsApp" });
    const svg = link.querySelector("svg");
    expect(svg).not.toBeNull();
    expect(svg).toHaveAttribute("aria-hidden", "true");
  });
});
