import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";

vi.mock("next/image", () => ({
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  default: ({ fill: _f, priority: _p, ...props }: Record<string, unknown>) => <img {...props} />,
}));

import { Setting } from "@/components/site/setting";

function photos(container: HTMLElement) {
  return Array.from(container.querySelectorAll("img")).filter((i) =>
    i.getAttribute("src")?.includes("/images/"),
  );
}

describe("Setting", () => {
  it('is the "#estate" anchor target', () => {
    const { container } = render(<Setting />);
    expect(container.querySelector("section")).toHaveAttribute("id", "estate");
    expect(container.querySelectorAll("#estate")).toHaveLength(1);
  });

  it('renders one h2 about "22,000" above a forest', () => {
    render(<Setting />);
    const h2s = screen.getAllByRole("heading", { level: 2 });
    expect(h2s).toHaveLength(1);
    expect(h2s[0]).toHaveTextContent(/22,000/);
    expect(h2s[0]).toHaveTextContent(/forest/i);
  });

  it("shows the stats 0.5 / 22,000 / 180°", () => {
    const { container } = render(<Setting />);
    const values = Array.from(container.querySelectorAll("dd")).map((d) => d.textContent?.trim());
    expect(values).toEqual(["0.5", "22,000", "180°"]);
  });

  it("renders 3 photos, each with non-empty alt", () => {
    const { container } = render(<Setting />);
    const imgs = photos(container);
    expect(imgs).toHaveLength(3);
    imgs.forEach((img) => expect(img.getAttribute("alt")?.trim()).toBeTruthy());
    expect(new Set(imgs.map((i) => i.getAttribute("src"))).size).toBe(3);
  });

  it("keeps the background monogram decorative", () => {
    const { container } = render(<Setting />);
    const mono = Array.from(container.querySelectorAll("img")).find((i) =>
      i.getAttribute("src")?.includes("monogram"),
    );
    expect(mono).toBeDefined();
    expect(mono).toHaveAttribute("alt", "");
  });

  it("contains no Nakshatra text", () => {
    const { container } = render(<Setting />);
    expect(container.innerHTML).not.toMatch(/nakshatra/i);
  });
});
