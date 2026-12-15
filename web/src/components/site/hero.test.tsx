import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";

vi.mock("next/image", () => ({
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  default: ({ fill: _f, priority: _p, ...props }: Record<string, unknown>) => <img {...props} />,
}));

import { Hero } from "@/components/site/hero";

describe("Hero", () => {
  it("renders exactly one h1 with the headline (text as authored, CSS may uppercase)", () => {
    render(<Hero />);
    const h1s = screen.getAllByRole("heading", { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0].textContent?.trim()).toMatch(/^an ascent into togetherness$/i);
  });

  it('has no eyebrow: the sub starts "Aaroha is a 22,000 sq. ft. event estate in Anekal, Bengaluru," (ADR-16, ADR-17)', () => {
    const { container } = render(<Hero />);
    const sub = screen.getByText(/22,000 sq\. ft\./);
    const text = sub.textContent!.replace(/\s+/g, " ").trim();
    expect(text.startsWith("Aaroha is a 22,000 sq. ft. event estate in Anekal, Bengaluru,")).toBe(true);
    expect(text).toMatch(/share one address\.$/);
    expect(container.textContent).not.toContain("\u00b7");
    expect(screen.queryByText(/Anekal\s*·\s*Bengaluru/)).toBeNull();
  });

  it("the sub's first sentence names Aaroha and Anekal, Bengaluru (ADR-17)", () => {
    render(<Hero />);
    const text = screen.getByText(/22,000 sq\. ft\./).textContent!.replace(/\s+/g, " ").trim();
    const first = text.split(/(?<=\.)\s+(?=[A-Z])/)[0];
    expect(first).toContain("Aaroha");
    expect(first).toContain("Anekal, Bengaluru");
    expect(first.indexOf("Aaroha")).toBe(0);
  });

  it('renders the sub line mentioning "22,000 sq. ft."', () => {
    render(<Hero />);
    const sub = screen.getByText(/22,000 sq\. ft\./);
    expect(sub.tagName).toBe("P");
  });

  it('links "Plan your occasion" to "/#book"', () => {
    render(<Hero />);
    expect(screen.getByRole("link", { name: /plan your occasion/i })).toHaveAttribute("href", "/#book");
  });

  it("links the secondary CTA to the estate section", () => {
    render(<Hero />);
    const href = screen.getByRole("link", { name: /explore the estate/i }).getAttribute("href");
    expect(["#estate", "/#estate"]).toContain(href);
  });

  // Layout v2: the logo lives in the always-solid nav; the hero card carries no logo.
  it("renders no logo image inside the hero card (v2)", () => {
    render(<Hero />);
    expect(screen.queryByRole("img", { name: "Aaroha" })).toBeNull();
  });

  it('renders the CTAs as pills: "Plan your occasion" light, "Explore the estate" glass', () => {
    render(<Hero />);
    const plan = screen.getByRole("link", { name: /plan your occasion/i });
    const explore = screen.getByRole("link", { name: /explore the estate/i });
    expect(plan).toHaveAttribute("data-variant", "light");
    expect(plan).toHaveAttribute("data-size", "pill");
    expect(explore).toHaveAttribute("data-variant", "glass");
    expect(explore).toHaveAttribute("data-size", "pill");
  });

  it("renders exactly 3 solid translucent mini cards (no blur): Celebrations, Weddings, Offsites", () => {
    const { container } = render(<Hero />);
    const cards = Array.from(container.querySelectorAll("li"));
    expect(cards).toHaveLength(3);
    expect(cards[0]).toHaveTextContent("01");
    expect(cards[0]).toHaveTextContent("Celebrations");
    expect(cards[0]).toHaveTextContent("8 or 24 hours");
    expect(cards[1]).toHaveTextContent("02");
    expect(cards[1]).toHaveTextContent("Weddings");
    expect(cards[1]).toHaveTextContent("Estate takeover");
    expect(cards[2]).toHaveTextContent("03");
    expect(cards[2]).toHaveTextContent("Offsites");
    expect(cards[2]).toHaveTextContent("Up to 50 guests");
    cards.forEach((c) => {
      expect(c).toHaveClass("bg-kaala/45", "border-white/15");
      expect(c.className).not.toMatch(/backdrop-blur/);
    });
  });

  it("hides the glass cards below md", () => {
    const { container } = render(<Hero />);
    const list = container.querySelector("ul");
    expect(list).toHaveClass("hidden", "md:flex");
  });

  it("renders the hero as a rounded inset card", () => {
    const { container } = render(<Hero />);
    expect(container.querySelector(".rounded-\\[24px\\]")).not.toBeNull();
  });

  it("keeps the background image decorative", () => {
    const { container } = render(<Hero />);
    const bg = Array.from(container.querySelectorAll("img")).find((i) =>
      i.getAttribute("src")?.includes("/images/"),
    );
    expect(bg).toBeDefined();
    expect(bg).toHaveAttribute("alt", "");
  });

  it("contains no Nakshatra text", () => {
    const { container } = render(<Hero />);
    expect(container.innerHTML).not.toMatch(/nakshatra/i);
  });

  // ADR-18: fluid clamp size so "TOGETHERNESS" never breaks mid-word at 320px.
  it("sizes the h1 with a fluid clamp and no mid-word breaking", () => {
    render(<Hero />);
    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1.className).toContain("text-[clamp(");
    expect(h1.className).not.toMatch(/break-words|break-all|hyphens-auto/);
    expect(h1.className).not.toMatch(/(^|\s)text-\[38px\]/);
    expect(h1.className).not.toMatch(/(^|\s)sm:text-5xl/);
  });

  it("the h1 clamp has a sane min/max (min >= 24px, max > min)", () => {
    render(<Hero />);
    const h1 = screen.getByRole("heading", { level: 1 });
    const m = h1.className.match(/text-\[clamp\((\d+)px,[^,]+,(\d+)px\)\]/);
    expect(m).not.toBeNull();
    const [min, max] = [Number(m![1]), Number(m![2])];
    expect(min).toBeGreaterThanOrEqual(24);
    expect(max).toBeGreaterThan(min);
  });
});
