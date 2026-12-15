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

  it("has the key section ids: the-name, estate, invitation, experiences, wellness, amenities, culinary, faq, book", () => {
    const { container } = render(<Home />);
    for (const id of [
      "the-name",
      "estate",
      "invitation",
      "experiences",
      "wellness",
      "amenities",
      "culinary",
      "faq",
      "book",
    ]) {
      expect(container.querySelectorAll(`#${id}`), `#${id}`).toHaveLength(1);
    }
  });

  it("orders the sections: hero, the-name, estate, invitation, experiences, wellness, amenities, culinary, gallery, testimonials, faq, book, final CTA", () => {
    const { container } = render(<Home />);
    const byId = (id: string) => container.querySelector(`#${id}`) as Element;
    const sequence: Array<[string, Element]> = [
      ["hero h1", screen.getByRole("heading", { level: 1 })],
      ["the-name", byId("the-name")],
      ["estate", byId("estate")],
      ["invitation", byId("invitation")],
      ["experiences", byId("experiences")],
      ["wellness", byId("wellness")],
      ["amenities", h2(/Everything within the gate/)],
      ["culinary", byId("culinary")],
      ["gallery", h2(/Moments at Aaroha/)],
      ["testimonials", h2(/Rested, celebrated, returning/)],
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

  it("puts the amenities heading inside #amenities, after #wellness and before #culinary", () => {
    const { container } = render(<Home />);
    const amen = h2(/Everything within the gate/);
    expect(container.querySelector("#amenities")?.contains(amen)).toBe(true);
  });

  it("renders the hero and every section inside <main>", () => {
    const { container } = render(<Home />);
    const main = container.querySelector("main") as HTMLElement;
    expect(main).not.toBeNull();
    expect(main.contains(screen.getByRole("heading", { level: 1 }))).toBe(true);
    for (const id of ["the-name", "experiences", "culinary", "faq", "book"]) {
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
