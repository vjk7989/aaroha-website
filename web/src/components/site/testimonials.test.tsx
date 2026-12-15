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

  it("renders exactly 3 quotes outside aria-hidden marquee copies", () => {
    const { container } = render(<Testimonials />);
    const visible = (sel: string) =>
      Array.from(container.querySelectorAll(sel)).filter(
        (el) => el.closest('[aria-hidden="true"]') === null,
      );
    expect(visible("blockquote")).toHaveLength(3);
    expect(visible("figure")).toHaveLength(3);
    const texts = visible("blockquote").map((q) => q.textContent ?? "");
    expect(texts[0]).toMatch(/^\W*Woke to hill mist/);
    expect(texts[1]).toMatch(/^\W*The food alone/);
    expect(texts[2]).toMatch(/^\W*Booked a room/);

    // the marquee duplicates exist, but only inside aria-hidden containers
    const hiddenContainers = container.querySelectorAll('[aria-hidden="true"]');
    const hiddenQuotes = Array.from(container.querySelectorAll("blockquote")).filter(
      (el) => el.closest('[aria-hidden="true"]') !== null,
    );
    expect(hiddenContainers.length).toBeGreaterThan(0);
    expect(hiddenQuotes.length).toBeGreaterThanOrEqual(3);
    expect(hiddenQuotes.length % 3).toBe(0);
    expect(container.querySelectorAll("blockquote")).toHaveLength(3 + hiddenQuotes.length);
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
