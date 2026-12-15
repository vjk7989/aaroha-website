import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { Testimonials } from "@/components/site/testimonials";
import type { Testimonial } from "@/lib/testimonials";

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

const WA = "https://wa.me/919742722000";

describe("Testimonials with the real (empty) data", () => {
  it('renders one h2 "Rested, celebrated, returning" and no h1', () => {
    render(<Testimonials />);
    const h2s = screen.getAllByRole("heading", { level: 2 });
    expect(h2s).toHaveLength(1);
    expect(h2s[0]).toHaveTextContent("Rested, celebrated, returning");
    expect(screen.queryAllByRole("heading", { level: 1 })).toHaveLength(0);
  });

  it('shows the line "Our first guests are on their way"', () => {
    render(<Testimonials />);
    expect(screen.getByText(/Our first guests are on their way/)).toBeInTheDocument();
  });

  it('has a "Be among the first" link to wa.me/919742722000 in a new tab', () => {
    render(<Testimonials />);
    const link = screen.getByRole("link", { name: /Be among the first/ });
    expect(link.getAttribute("href") ?? "").toMatch(new RegExp(`^${WA}(\\?|$)`));
    expect(link).toHaveAttribute("target", "_blank");
    expect(link.getAttribute("rel") ?? "").toContain("noopener");
  });

  it("renders no marquee, quotes, figures, list or review cards", () => {
    const { container } = render(<Testimonials />);
    expect(container.querySelector(".marquee, .marquee-track, .marquee-copy")).toBeNull();
    expect(container.querySelectorAll("blockquote, figure, ul, ol, li")).toHaveLength(0);
    expect(container.querySelector('[aria-hidden="true"] a')).toBeNull();
    expect(screen.queryByText(/Google review/i)).toBeNull();
    expect(screen.queryByRole("img", { name: /out of 5 stars/ })).toBeNull();
    // the only link is the WhatsApp invitation
    expect(screen.getAllByRole("link")).toHaveLength(1);
  });

  it('has no "Nakshatra" text', () => {
    const { container } = render(<Testimonials />);
    expect(container.textContent ?? "").not.toMatch(/nakshat?ra/i);
  });
});

describe("Testimonials with mocked non-empty data", () => {
  const mocked: Testimonial[] = [
    { kind: "text", quote: "Mocked text quote", name: "Text Guest", place: "Bengaluru" },
    {
      kind: "google",
      quote: "Mocked google quote",
      name: "Google Guest",
      rating: 4,
      url: "https://g.page/r/mock",
    },
    {
      kind: "instagram",
      url: "https://www.instagram.com/reel/mock",
      caption: "Mocked reel caption",
      handle: "@mockhandle",
    },
  ];

  afterEach(() => {
    vi.doUnmock("@/lib/testimonials");
    vi.resetModules();
  });

  async function renderMocked(items: Testimonial[] = mocked) {
    vi.resetModules();
    vi.doMock("@/lib/testimonials", () => ({ testimonials: items }));
    const mod = await import("@/components/site/testimonials");
    return render(<mod.Testimonials />);
  }

  const visible = (container: HTMLElement, sel: string) =>
    Array.from(container.querySelectorAll<HTMLElement>(sel)).filter(
      (el) => el.closest('[aria-hidden="true"]') === null,
    );

  it("renders the marquee and not the placeholder", async () => {
    const { container } = await renderMocked();
    expect(container.querySelector(".marquee")).not.toBeNull();
    expect(screen.queryByText(/Our first guests are on their way/)).toBeNull();
    expect(screen.queryByRole("link", { name: /Be among the first/ })).toBeNull();
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      "Rested, celebrated, returning",
    );
  });

  it("renders each kind exactly once outside aria-hidden copies", async () => {
    const { container } = await renderMocked();
    const text = (t: string) => visible(container, "*").filter((el) => el.textContent === t);
    expect(visible(container, "blockquote")).toHaveLength(1);
    expect(visible(container, "blockquote")[0]).toHaveTextContent("Mocked text quote");
    expect(visible(container, "figcaption")[0]).toHaveTextContent("Text Guest, Bengaluru");
    expect(visible(container, "figcaption")[0].textContent).not.toContain("\u00b7");
    expect(text("“Mocked google quote”")).toHaveLength(1);
    expect(text("Google Guest")).toHaveLength(1);
    expect(text("Mocked reel caption")).toHaveLength(1);
    expect(text("@mockhandle")).toHaveLength(1);
  });

  it("google card shows a star rating with an aria-label and links to the review", async () => {
    const { container } = await renderMocked();
    const stars = screen.getAllByRole("img", { name: "4 out of 5 stars" });
    expect(stars).toHaveLength(1); // copies are aria-hidden, so only one is exposed
    const googleLinks = visible(container, 'a[href="https://g.page/r/mock"]');
    expect(googleLinks).toHaveLength(1);
    expect(within(googleLinks[0]).getByText(/Google review/)).toBeInTheDocument();
    expect(googleLinks[0]).toHaveAttribute("target", "_blank");
    expect(googleLinks[0].getAttribute("rel") ?? "").toContain("noopener");
  });

  it("instagram card links out with target _blank and rel noopener", async () => {
    const { container } = await renderMocked();
    const ig = visible(container, 'a[href="https://www.instagram.com/reel/mock"]');
    expect(ig).toHaveLength(1);
    expect(ig[0]).toHaveAttribute("target", "_blank");
    expect(ig[0].getAttribute("rel") ?? "").toContain("noopener");
    expect(ig[0]).not.toHaveAttribute("tabindex");
  });

  it("duplicate loop copies are aria-hidden and their links are out of the tab order", async () => {
    const { container } = await renderMocked();
    const hidden = container.querySelectorAll('[aria-hidden="true"]');
    expect(hidden.length).toBeGreaterThan(0);
    const allQuotes = container.querySelectorAll("blockquote");
    expect(allQuotes.length).toBeGreaterThan(1);
    const hiddenLinks = Array.from(container.querySelectorAll("a")).filter(
      (a) => a.closest('[aria-hidden="true"]') !== null,
    );
    expect(hiddenLinks.length).toBeGreaterThan(0);
    hiddenLinks.forEach((a) => expect(a).toHaveAttribute("tabindex", "-1"));
    // every copy is a full set: each kind appears the same number of times
    expect(container.querySelectorAll('a[href="https://g.page/r/mock"]').length).toBe(
      allQuotes.length,
    );
  });

  it("a single item still fills the loop, with only one exposed copy", async () => {
    const { container } = await renderMocked([mocked[0]]);
    expect(visible(container, "blockquote")).toHaveLength(1);
    expect(container.querySelectorAll("blockquote").length).toBeGreaterThanOrEqual(4);
  });

  it("instagram thumb renders as a decorative image when given", async () => {
    const { container } = await renderMocked([
      { ...(mocked[2] as Extract<Testimonial, { kind: "instagram" }>), thumb: "/images/pool.jpg" },
    ]);
    const img = visible(container, "img")[0];
    expect(img).toHaveAttribute("src", "/images/pool.jpg");
    expect(img).toHaveAttribute("alt", "");
  });
});
