import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Testimonials } from "@/components/site/testimonials";

describe("Testimonials", () => {
  it('renders the h2 "Rested, restored, returning"', () => {
    render(<Testimonials />);
    const h2s = screen.getAllByRole("heading", { level: 2 });
    expect(h2s).toHaveLength(1);
    expect(h2s[0]).toHaveTextContent("Rested, restored, returning");
  });

  it("renders no h1", () => {
    render(<Testimonials />);
    expect(screen.queryAllByRole("heading", { level: 1 })).toHaveLength(0);
  });

  it("renders exactly 3 quotes", () => {
    const { container } = render(<Testimonials />);
    expect(container.querySelectorAll("blockquote")).toHaveLength(3);
    expect(container.querySelectorAll("figure")).toHaveLength(3);
  });

  it("renders the three expected quote texts in order", () => {
    const { container } = render(<Testimonials />);
    const quotes = Array.from(container.querySelectorAll("blockquote")).map(
      (q) => q.textContent ?? "",
    );
    expect(quotes[0]).toMatch(/^\W*Woke to hill mist/);
    expect(quotes[1]).toMatch(/^\W*The food alone/);
    expect(quotes[2]).toMatch(/^\W*Booked a room/);
    for (const q of quotes) expect(q.trim().length).toBeGreaterThan(10);
  });

  it("gives each quote a non-empty attribution in the same figure", () => {
    const { container } = render(<Testimonials />);
    const figures = container.querySelectorAll("figure");
    figures.forEach((fig) => {
      expect(fig.querySelector("blockquote")).not.toBeNull();
      const caption = fig.querySelector("figcaption");
      expect(caption).not.toBeNull();
      expect(caption?.textContent?.trim()).toBeTruthy();
    });
  });
});
