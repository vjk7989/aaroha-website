import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import Home from "@/app/page";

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

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
}));

/** Position of a node in document order (lower = earlier). */
function before(a: Element, b: Element) {
  return Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
}

function h2(text: string | RegExp) {
  return screen.getByRole("heading", { level: 2, name: text });
}

describe("Home page", () => {
  it('renders exactly one h1, "An ascent into togetherness"', () => {
    render(<Home />);
    const h1s = screen.getAllByRole("heading", { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent("An ascent into togetherness");
  });

  it("has the v2 section ids exactly once: numbers, the-name, experiences, estate, wellness, culinary, faq, book", () => {
    const { container } = render(<Home />);
    for (const id of ["numbers", "the-name", "experiences", "estate", "wellness", "culinary", "faq", "book"]) {
      expect(container.querySelectorAll(`#${id}`), `#${id}`).toHaveLength(1);
    }
  });

  it("no longer renders the deleted v1 sections (invitation, amenities, setting)", () => {
    const { container } = render(<Home />);
    for (const id of ["invitation", "amenities", "setting"]) {
      expect(container.querySelector(`#${id}`), `#${id}`).toBeNull();
    }
  });

  it("keeps every section id unique on the page", () => {
    const { container } = render(<Home />);
    const ids = Array.from(container.querySelectorAll("[id]")).map((el) => el.id);
    expect(ids.length).toBe(new Set(ids).size);
  });

  it("orders the v2 sections: hero, numbers, the-name, experiences, estate, wellness, culinary, gallery, testimonials, journal, faq, book, final CTA", () => {
    const { container } = render(<Home />);
    const byId = (id: string) => container.querySelector(`#${id}`) as Element;
    const sequence: Array<[string, Element]> = [
      ["hero h1", screen.getByRole("heading", { level: 1 })],
      ["numbers", byId("numbers")],
      ["the-name", byId("the-name")],
      ["experiences", byId("experiences")],
      ["estate", byId("estate")],
      ["wellness", byId("wellness")],
      ["culinary", byId("culinary")],
      ["gallery", h2(/Moments at Aaroha/)],
      ["testimonials", h2(/Rested, celebrated, returning/)],
      ["journal", h2(/Notes from the estate/)],
      ["faq", byId("faq")],
      ["book", byId("book")],
      ["final cta", h2(/Your occasion, held here/)],
    ];
    for (const [name, el] of sequence) expect(el, name).toBeTruthy();
    for (let i = 1; i < sequence.length; i++) {
      const [prevName, prev] = sequence[i - 1];
      const [name, el] = sequence[i];
      expect(before(prev, el), `${prevName} should precede ${name}`).toBe(true);
    }
  });

  it('puts "Aaroha, meaning ascent." inside #the-name and "Everything within the gate." inside #estate', () => {
    const { container } = render(<Home />);
    expect(container.querySelector("#the-name")?.contains(h2("Aaroha, meaning ascent."))).toBe(true);
    expect(container.querySelector("#estate")?.contains(h2(/Everything within the gate/))).toBe(true);
  });

  it('points the hero "Explore the estate" CTA at an existing #estate section', () => {
    const { container } = render(<Home />);
    const href = screen.getByRole("link", { name: /explore the estate/i }).getAttribute("href") ?? "";
    const id = href.split("#")[1];
    expect(id).toBe("estate");
    expect(container.querySelector(`#${id}`)).not.toBeNull();
  });

  it("points every in-page /#book link at the existing #book section", () => {
    const { container } = render(<Home />);
    const book = Array.from(container.querySelectorAll('a[href="/#book"]'));
    expect(book.length).toBeGreaterThan(0);
    expect(container.querySelector("#book")).not.toBeNull();
  });

  it("renders the hero and every section inside <main>", () => {
    const { container } = render(<Home />);
    const main = container.querySelector("main") as HTMLElement;
    expect(main).not.toBeNull();
    expect(main.contains(screen.getByRole("heading", { level: 1 }))).toBe(true);
    for (const id of ["numbers", "the-name", "experiences", "estate", "wellness", "culinary", "faq", "book"]) {
      expect(main.querySelector(`#${id}`), id).not.toBeNull();
    }
  });

  it("no longer renders the deleted kitchen section", () => {
    const { container } = render(<Home />);
    expect(container.querySelector("#kitchen")).toBeNull();
  });

  it('has no "Nakshatra" anywhere in the rendered text or attributes', () => {
    const { container } = render(<Home />);
    expect(container.textContent ?? "").not.toMatch(/nakshat?ra/i);
    expect(container.innerHTML).not.toMatch(/nakshat?ra/i);
  });
});
