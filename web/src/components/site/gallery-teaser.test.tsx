import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { GalleryTeaser } from "@/components/site/gallery-teaser";
import { gallery } from "@/lib/gallery";

vi.mock("next/image", () => ({
  default: ({
    src,
    alt,
    fill: _fill,
    priority: _priority,
    ...rest
  }: Record<string, unknown>) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src as string} alt={alt as string} {...rest} />
  ),
}));

const renderedHref = (href: string) => href.replace(/(.)\/(?=[?#]|$)/, "$1");

describe("GalleryTeaser", () => {
  it("shows at most 6 photos, the first 6 of the gallery", () => {
    render(<GalleryTeaser />);
    const buttons = screen.getAllByRole("button", { name: /^View photo:/ });
    expect(buttons.length).toBeLessThanOrEqual(6);
    expect(buttons).toHaveLength(Math.min(6, gallery.length));
    buttons.forEach((b, i) => expect(b).toHaveAccessibleName(`View photo: ${gallery[i].alt}`));
    expect(screen.queryByRole("button", { name: `View photo: ${gallery[6].alt}` })).toBeNull();
  });

  it('shows h2 "Moments at Aaroha" with no "Gallery" eyebrow (ADR-16)', () => {
    render(<GalleryTeaser />);
    expect(screen.queryByText("Gallery")).toBeNull();
    const h2s = screen.getAllByRole("heading", { level: 2 });
    expect(h2s).toHaveLength(1);
    expect(h2s[0]).toHaveTextContent("Moments at Aaroha");
    expect(screen.queryAllByRole("heading", { level: 1 })).toHaveLength(0);
  });

  it("links to /gallery/", () => {
    render(<GalleryTeaser />);
    const link = screen.getByRole("link", { name: /full gallery/i });
    // next/link strips the trailing slash under vitest (__NEXT_TRAILING_SLASH unset); the
    // build keeps it via next.config trailingSlash. Same normalisation as nav.test.tsx.
    expect(link).toHaveAttribute("href", renderedHref("/gallery/"));
  });

  it('has no "Nakshatra" text', () => {
    const { container } = render(<GalleryTeaser />);
    expect(container.textContent ?? "").not.toMatch(/nakshat?ra/i);
  });
});
