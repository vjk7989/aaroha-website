import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";

vi.mock("next/image", () => ({
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  default: ({ fill: _f, priority: _p, ...props }: Record<string, unknown>) => <img {...props} />,
}));

import { EstateAmenities } from "@/components/site/estate-amenities";

const amenities = [
  "Lush lawn",
  "Hall for 50",
  "Swimming pool",
  "3 bedrooms",
  "Terrace machan",
  "Full estate",
];

const normalise = (s: string | null | undefined) => (s ?? "").replace(/[‘’]/g, "'");

describe("EstateAmenities", () => {
  it("renders exactly one h2", () => {
    render(<EstateAmenities />);
    expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(1);
  });

  it("lists the 6 amenities in order", () => {
    const { container } = render(<EstateAmenities />);
    const items = container.querySelectorAll("ul > li");
    expect(items).toHaveLength(6);
    amenities.forEach((title, i) => {
      expect(screen.getByText(title)).toBeInTheDocument();
      expect(items[i]).toHaveTextContent(title);
    });
  });

  it("hides the amenity icons from assistive tech", () => {
    const { container } = render(<EstateAmenities />);
    container.querySelectorAll("ul > li svg").forEach((svg) =>
      expect(svg).toHaveAttribute("aria-hidden", "true"),
    );
  });

  it('closes with "Come for the reason you\'re marking."', () => {
    const { container } = render(<EstateAmenities />);
    expect(normalise(container.textContent)).toContain("Come for the reason you're marking.");
  });

  it("gives every photo a non-empty alt", () => {
    const { container } = render(<EstateAmenities />);
    const imgs = container.querySelectorAll("img");
    expect(imgs.length).toBeGreaterThan(0);
    imgs.forEach((img) => expect(img.getAttribute("alt")?.trim()).toBeTruthy());
  });

  it("contains no Nakshatra text", () => {
    const { container } = render(<EstateAmenities />);
    expect(container.innerHTML).not.toMatch(/nakshatra/i);
  });
});
