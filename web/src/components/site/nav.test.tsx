import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen, within } from "@testing-library/react";

vi.mock("next/image", () => ({
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  default: ({ fill: _f, priority: _p, ...props }: Record<string, unknown>) => <img {...props} />,
}));

const pathnameMock = vi.fn(() => "/");
vi.mock("next/navigation", () => ({
  usePathname: () => pathnameMock(),
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn() }),
}));

import { Nav } from "@/components/site/nav";
import { navLinks } from "@/lib/site";

// Source of truth is navLinks; the literal list is pinned in src/lib/site.test.ts.
// next/link strips a non-root trailing slash from the pathname when __NEXT_TRAILING_SLASH
// is unset (as under vitest; the build sets it from next.config trailingSlash).
const renderedHref = (href: string) => href.replace(/(.)\/(?=[?#]|$)/, "$1");
const expectedLinks = navLinks.map((l) => [l.label, renderedHref(l.href)] as const);

function setScrollY(y: number) {
  Object.defineProperty(window, "scrollY", { value: y, configurable: true, writable: true });
}

function scrollTo(y: number) {
  act(() => {
    setScrollY(y);
    fireEvent.scroll(window);
  });
}

function header() {
  return screen.getByRole("banner");
}

function logoSrc() {
  return within(header()).getByRole("img", { name: "Aaroha" }).getAttribute("src") ?? "";
}

// Layout v2: the nav is always solid (white/90 + blur, olive text, dark logo); no scroll state.
function expectSolid() {
  expect(header()).toHaveClass("bg-white/90", "backdrop-blur", "text-olive");
  expect(header()).not.toHaveClass("bg-transparent");
  expect(header()).not.toHaveClass("text-white");
  expect(logoSrc()).toContain("logo-dark.png");
  expect(logoSrc()).not.toContain("logo-light.png");
}

describe("Nav", () => {
  beforeEach(() => {
    pathnameMock.mockReturnValue("/");
    setScrollY(0);
  });
  afterEach(() => {
    setScrollY(0);
    vi.restoreAllMocks();
  });

  it("is fixed at the top", () => {
    render(<Nav />);
    expect(header()).toHaveClass("fixed", "top-0");
  });

  it('is solid (white bg, olive text, dark logo) at the top of "/" (v2)', () => {
    render(<Nav />);
    expectSolid();
  });

  it('stays solid on "/" after scrolling down and back to the top', () => {
    render(<Nav />);
    scrollTo(41);
    expectSolid();
    scrollTo(40);
    expectSolid();
    scrollTo(0);
    expectSolid();
  });

  it("is solid when mounted already scrolled", () => {
    setScrollY(200);
    render(<Nav />);
    expectSolid();
  });

  it('is solid on a non-home path ("/contact/") at scrollY 0', () => {
    pathnameMock.mockReturnValue("/contact/");
    render(<Nav />);
    expectSolid();
  });

  it("registers no scroll listener (the scroll behaviour was removed)", () => {
    const addSpy = vi.spyOn(window, "addEventListener");
    const { unmount } = render(<Nav />);
    expect(addSpy.mock.calls.find(([type]) => type === "scroll")).toBeUndefined();
    unmount();
  });

  it('marks the current page link active (olive) and others olive/70', () => {
    pathnameMock.mockReturnValue("/gallery/");
    render(<Nav />);
    const nav = within(header()).getAllByRole("navigation")[0];
    const gallery = within(nav).getByRole("link", { name: "Gallery" });
    const journal = within(nav).getByRole("link", { name: "Journal" });
    expect(gallery).toHaveClass("text-olive");
    expect(gallery).not.toHaveClass("text-olive/70");
    expect(journal).toHaveClass("text-olive/70");
  });

  it('renders "Plan your occasion" as an olive pill (default variant)', () => {
    render(<Nav />);
    const cta = within(header()).getAllByRole("link", { name: /plan your occasion/i })[0];
    expect(cta).toHaveAttribute("data-size", "pill");
    expect(cta).toHaveAttribute("data-variant", "default");
    expect(cta).toHaveClass("bg-olive", "text-white");
  });

  it("renders all 5 nav links with the correct hrefs", () => {
    render(<Nav />);
    const nav = within(header()).getAllByRole("navigation")[0];
    const links = within(nav).getAllByRole("link");
    expect(navLinks).toHaveLength(5);
    expect(links).toHaveLength(5);
    expect(links.map((a) => a.textContent?.trim())).toEqual([
      "Experiences",
      "Estate",
      "Gallery",
      "Journal",
      "Contact",
    ]);
    expectedLinks.forEach(([label, href], i) => {
      expect(links[i]).toHaveTextContent(label);
      expect(links[i]).toHaveAttribute("href", href);
    });
  });

  it("pins the rendered hrefs literally", () => {
    render(<Nav />);
    const nav = within(header()).getAllByRole("navigation")[0];
    expect(within(nav).getAllByRole("link").map((a) => a.getAttribute("href"))).toEqual([
      "/#experiences",
      "/#estate",
      renderedHref("/gallery/"),
      renderedHref("/blog/"),
      renderedHref("/contact/"),
    ]);
  });

  it('renders a "Plan your occasion" link to "/#book"', () => {
    render(<Nav />);
    expect(screen.getByRole("link", { name: /plan your occasion/i })).toHaveAttribute("href", "/#book");
  });

  it("renders the Aaroha logo inside a home link", () => {
    render(<Nav />);
    const logo = within(header()).getByRole("img", { name: "Aaroha" });
    expect(logo.closest("a")).toHaveAttribute("href", "/");
  });

  it("contains no Nakshatra text", () => {
    const { container } = render(<Nav />);
    expect(container.textContent).not.toMatch(/nakshatra/i);
    expect(container.innerHTML).not.toMatch(/nakshatra/i);
  });

  it("renders no h1", () => {
    render(<Nav />);
    expect(screen.queryByRole("heading", { level: 1 })).toBeNull();
  });

  // ADR-18: the side-sheet menu is replaced by a fixed bottom tab bar below md.
  it('has no side-sheet menu: no "Open menu" button and no dialog', () => {
    render(<Nav />);
    expect(screen.queryByRole("button", { name: /open menu/i })).toBeNull();
    expect(screen.queryByRole("button", { name: /menu/i })).toBeNull();
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  describe("mobile bottom tab bar (ADR-18)", () => {
    const mobileNav = () => screen.getByRole("navigation", { name: "Mobile" });
    const tabs = () => within(mobileNav()).getAllByRole("link");
    const current = () => tabs().filter((a) => a.getAttribute("aria-current") === "page");

    it('renders exactly one <nav aria-label="Mobile">, outside the header', () => {
      render(<Nav />);
      expect(screen.getAllByRole("navigation", { name: "Mobile" })).toHaveLength(1);
      expect(header()).not.toContainElement(mobileNav());
      expect(mobileNav().tagName).toBe("NAV");
    });

    it("is fixed to the bottom and hidden from md up", () => {
      render(<Nav />);
      expect(mobileNav()).toHaveClass("fixed", "bottom-0", "inset-x-0", "md:hidden");
      expect(mobileNav()).not.toHaveClass("top-0");
    });

    it("pads for the iOS home indicator (safe-area inset)", () => {
      render(<Nav />);
      expect(mobileNav().className).toContain("env(safe-area-inset-bottom)");
    });

    it("has exactly 5 links in order: Home, Experiences, Gallery, Journal, Contact", () => {
      render(<Nav />);
      expect(tabs()).toHaveLength(5);
      expect(tabs().map((a) => a.textContent?.trim())).toEqual(["Home", "Experiences", "Gallery", "Journal", "Contact"]);
    });

    it("links to /, /#experiences, /gallery/, /blog/, /contact/", () => {
      render(<Nav />);
      expect(tabs().map((a) => a.getAttribute("href"))).toEqual([
        "/",
        "/#experiences",
        renderedHref("/gallery/"),
        renderedHref("/blog/"),
        renderedHref("/contact/"),
      ]);
    });

    it("gives each tab an accessible name from its visible label", () => {
      render(<Nav />);
      for (const name of ["Home", "Experiences", "Gallery", "Journal", "Contact"]) {
        const link = within(mobileNav()).getByRole("link", { name });
        const label = within(link).getByText(name);
        expect(label).toBeVisible();
        expect(label).not.toHaveClass("sr-only");
      }
    });

    it("gives each tab one decorative (aria-hidden) icon", () => {
      render(<Nav />);
      for (const link of tabs()) {
        const svgs = link.querySelectorAll("svg");
        expect(svgs).toHaveLength(1);
        expect(svgs[0]).toHaveAttribute("aria-hidden", "true");
      }
    });

    it("makes each tab at least 44px tall (min-h-11 or larger)", () => {
      render(<Nav />);
      const ok = /(^|\s)min-h-(11|12|14|16|20|24)(\s|$)/;
      for (const link of tabs()) expect(link.className).toMatch(ok);
    });

    it.each([
      ["/", "Home"],
      ["/experiences/weddings", "Experiences"],
      ["/experiences/weddings/", "Experiences"],
      ["/experiences", "Experiences"],
      ["/gallery", "Gallery"],
      ["/gallery/", "Gallery"],
      ["/blog", "Journal"],
      ["/blog/", "Journal"],
      ["/blog/what-is-a-sound-bath", "Journal"],
      ["/contact/", "Contact"],
      ["/contact", "Contact"],
    ])('on "%s" exactly one tab (%s) has aria-current="page"', (path, label) => {
      pathnameMock.mockReturnValue(path);
      render(<Nav />);
      expect(current()).toHaveLength(1);
      expect(current()[0]).toHaveTextContent(label);
    });

    it.each(["/unknown/", "/estate", "/blog-archive", "/gallery/extra", "/contacts", "/experiencesx", ""])(
      'on "%s" no tab is current',
      (path) => {
        pathnameMock.mockReturnValue(path);
        render(<Nav />);
        expect(current()).toHaveLength(0);
      },
    );

    it('does not mark Home current off "/" (e.g. on /blog/)', () => {
      pathnameMock.mockReturnValue("/blog/");
      render(<Nav />);
      expect(within(mobileNav()).getByRole("link", { name: "Home" })).not.toHaveAttribute("aria-current");
    });

    it("tints only the active tab icon with text-gold-ink; no plain text-gold on the bar", () => {
      pathnameMock.mockReturnValue("/gallery/");
      render(<Nav />);
      for (const link of tabs()) {
        const icon = link.querySelector("svg")!;
        const active = link.getAttribute("aria-current") === "page";
        expect(icon.classList.contains("text-gold-ink")).toBe(active);
      }
      const all = [mobileNav(), ...Array.from(mobileNav().querySelectorAll("*"))];
      for (const el of all) expect(el.classList.contains("text-gold")).toBe(false);
    });

    it("re-evaluates the active tab when the pathname changes", () => {
      pathnameMock.mockReturnValue("/");
      const { rerender } = render(<Nav />);
      expect(current()[0]).toHaveTextContent("Home");
      pathnameMock.mockReturnValue("/contact/");
      rerender(<Nav />);
      expect(current()).toHaveLength(1);
      expect(current()[0]).toHaveTextContent("Contact");
    });
  });

  describe("desktop header (ADR-18 unchanged content, larger hit areas)", () => {
    const desktopNav = () => within(header()).getByRole("navigation");

    it("keeps the desktop links unchanged and gives each py-3", () => {
      render(<Nav />);
      const links = within(desktopNav()).getAllByRole("link");
      expect(links.map((a) => a.textContent?.trim())).toEqual(["Experiences", "Estate", "Gallery", "Journal", "Contact"]);
      for (const link of links) expect(link).toHaveClass("py-3");
    });

    it("hides the desktop nav and CTA below md", () => {
      render(<Nav />);
      expect(desktopNav()).toHaveClass("hidden", "md:flex");
      expect(within(header()).getByRole("link", { name: /plan your occasion/i })).toHaveClass("hidden", "md:inline-flex");
    });

    it("keeps exactly one Plan your occasion CTA (in the header, not the tab bar)", () => {
      render(<Nav />);
      expect(screen.getAllByRole("link", { name: /plan your occasion/i })).toHaveLength(1);
      expect(
        within(screen.getByRole("navigation", { name: "Mobile" })).queryByRole("link", { name: /plan your occasion/i }),
      ).toBeNull();
    });

    it("gives the logo home link min-h-11", () => {
      render(<Nav />);
      expect(within(header()).getByRole("link", { name: /aaroha home/i })).toHaveClass("min-h-11");
    });
  });
});
