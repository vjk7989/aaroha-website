import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";

vi.mock("next/image", () => ({
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  default: ({ fill: _f, priority: _p, ...props }: Record<string, unknown>) => <img {...props} />,
}));

import { TheName } from "@/components/site/the-name";

describe("TheName", () => {
  it('renders one h2 "Aaroha, meaning ascent."', () => {
    render(<TheName />);
    const h2s = screen.getAllByRole("heading", { level: 2 });
    expect(h2s).toHaveLength(1);
    expect(h2s[0].textContent?.trim()).toBe("Aaroha, meaning ascent.");
    expect(screen.queryByRole("heading", { level: 1 })).toBeNull();
  });

  it("contains the Devanagari word आरोह", () => {
    const { container } = render(<TheName />);
    expect(container.textContent).toContain("आरोह");
  });

  it('has id="the-name" on the section', () => {
    const { container } = render(<TheName />);
    expect(container.querySelector("section#the-name")).not.toBeNull();
  });

  it('renders no "The name" eyebrow above the heading (ADR-16)', () => {
    render(<TheName />);
    expect(screen.queryByText("The name")).toBeNull();
  });

  it("marks the Devanagari note with lang=hi and explains it", () => {
    render(<TheName />);
    const word = screen.getByText("आरोह");
    expect(word).toHaveAttribute("lang", "hi");
    expect(screen.getByText(/ascending scale of a raga/i)).toBeInTheDocument();
  });

  it("renders the two name paragraphs", () => {
    render(<TheName />);
    expect(screen.getByText(/In Sanskrit, Aaroha is a rising/)).toBeInTheDocument();
    expect(screen.getByText(/founding structure/)).toBeInTheDocument();
  });

  it("renders exactly the 3 hairline rows (label + meta) in order", () => {
    const { container } = render(<TheName />);
    const rows = Array.from(container.querySelectorAll("li"));
    expect(rows).toHaveLength(3);
    const pairs = rows.map((li) => Array.from(li.querySelectorAll("span")).map((s) => s.textContent?.trim()));
    expect(pairs).toEqual([
      ["8-hour social", "Day & evening"],
      ["24-hour stay", "Private estate"],
      ["Every occasion", "Birthdays to weddings"],
    ]);
  });

  it('links "Plan your occasion" to "/#book" (and has no other links)', () => {
    render(<TheName />);
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveTextContent(/plan your occasion/i);
    expect(links[0]).toHaveAttribute("href", "/#book");
  });

  it("uses the courtyard-tree image in the about card", () => {
    const { container } = render(<TheName />);
    const img = container.querySelector("img");
    expect(img?.getAttribute("src")).toContain("/images/courtyard-tree.jpg");
  });

  it("gives every image a non-empty alt", () => {
    const { container } = render(<TheName />);
    const imgs = container.querySelectorAll("img");
    expect(imgs.length).toBeGreaterThan(0);
    imgs.forEach((img) => expect(img.getAttribute("alt")?.trim()).toBeTruthy());
  });

  it("contains no Nakshatra text", () => {
    const { container } = render(<TheName />);
    expect(container.innerHTML).not.toMatch(/nakshatra/i);
  });
});
