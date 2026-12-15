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

  it("renders the pull quote", () => {
    const { container } = render(<TheName />);
    const quote = container.querySelector("blockquote");
    expect(quote).not.toBeNull();
    expect(quote!.textContent).toContain("An estate that rises with every occasion it holds.");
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
