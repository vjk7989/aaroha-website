import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import GalleryPage, { metadata } from "@/app/gallery/page";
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

// Shared chrome carries its own WhatsApp links; stub it so the wa.me assertion only sees the page.
vi.mock("@/components/site/nav", () => ({ Nav: () => <nav data-testid="nav" /> }));
vi.mock("@/components/site/footer", () => ({ Footer: () => <footer data-testid="footer" /> }));
vi.mock("@/components/site/final-cta", () => ({
  FinalCta: () => <section data-testid="final-cta" />,
}));

describe("gallery page metadata", () => {
  it('has title "Gallery: Photos of the Estate"', () => {
    expect(metadata.title).toBe("Gallery: Photos of the Estate");
  });

  it("has a non-empty description of at most 155 characters", () => {
    const d = metadata.description ?? "";
    expect(d.length).toBeGreaterThan(0);
    expect(d.length).toBeLessThanOrEqual(155);
  });

  it('description does not contain "private event estate" (any case)', () => {
    expect((metadata.description ?? "").toLowerCase()).not.toContain("private event estate");
  });

  it('canonical is "/gallery/"', () => {
    expect(metadata.alternates?.canonical).toBe("/gallery/");
  });

  it('never says "Nakshatra"', () => {
    expect(JSON.stringify(metadata)).not.toMatch(/nakshat?ra/i);
  });
});

describe("gallery page", () => {
  it('renders exactly one h1 "Photos of the estate"', () => {
    render(<GalleryPage />);
    const h1s = screen.getAllByRole("heading", { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent("Photos of the estate");
  });

  it('the PageHero description\'s first sentence names "Aaroha" and "Anekal, Bengaluru" (ADR-17)', () => {
    render(<GalleryPage />);
    const h1 = screen.getByRole("heading", { level: 1 });
    const desc = h1.nextElementSibling as HTMLElement | null;
    expect(desc?.tagName).toBe("P");
    const text = desc!.textContent!.replace(/\s+/g, " ").trim();
    const first = text.split(/(?<=[.!?])\s+(?=[A-Z])/)[0];
    expect(first).toContain("Aaroha");
    expect(first).toContain("Anekal, Bengaluru");
    expect(first).toMatch(/Aaroha, an event estate in Anekal, Bengaluru/);
  });

  it("renders the full gallery", () => {
    render(<GalleryPage />);
    expect(screen.getAllByRole("button", { name: /^View photo:/ })).toHaveLength(gallery.length);
  });

  it("links to WhatsApp wa.me/919742722000 in a new tab", () => {
    render(<GalleryPage />);
    const wa = screen
      .getAllByRole("link")
      .filter((a) => (a.getAttribute("href") ?? "").startsWith("https://wa.me/919742722000"));
    expect(wa.length).toBeGreaterThan(0);
    expect(wa[0]).toHaveAttribute("target", "_blank");
    expect(wa[0].getAttribute("rel") ?? "").toContain("noopener");
  });

  it('has no "Nakshatra" in rendered text', () => {
    const { container } = render(<GalleryPage />);
    expect(container.textContent ?? "").not.toMatch(/nakshat?ra/i);
  });
});
