import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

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

function expectTransparent() {
  expect(header()).toHaveClass("bg-transparent", "text-white");
  expect(header()).not.toHaveClass("text-olive");
  expect(header()).not.toHaveClass("backdrop-blur");
  expect(logoSrc()).toContain("logo-light.png");
}

function expectSolid() {
  expect(header()).toHaveClass("backdrop-blur", "text-olive");
  expect(header().className).toMatch(/\bbg-cream/);
  expect(header()).not.toHaveClass("bg-transparent");
  expect(header()).not.toHaveClass("text-white");
  expect(logoSrc()).toContain("logo-dark.png");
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

  it('is transparent with white text on "/" at scrollY 0', () => {
    render(<Nav />);
    expectTransparent();
  });

  it("switches to the solid cream/blur/olive style after scrolling past 40px", () => {
    render(<Nav />);
    scrollTo(41);
    expectSolid();
  });

  it("stays transparent at exactly 40px (boundary)", () => {
    render(<Nav />);
    scrollTo(40);
    expectTransparent();
  });

  it("reverts to transparent when scrolled back to <= 40px", () => {
    render(<Nav />);
    scrollTo(500);
    expectSolid();
    scrollTo(40);
    expectTransparent();
    scrollTo(0);
    expectTransparent();
  });

  it("starts solid when mounted already scrolled past 40px on home", () => {
    setScrollY(200);
    render(<Nav />);
    expectSolid();
  });

  it('is solid on a non-home path ("/contact") even at scrollY 0', () => {
    pathnameMock.mockReturnValue("/contact");
    render(<Nav />);
    expectSolid();
  });

  it("stays solid on a non-home path after scrolling back to top", () => {
    pathnameMock.mockReturnValue("/contact");
    render(<Nav />);
    scrollTo(100);
    scrollTo(0);
    expectSolid();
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

  it('opens a dialog listing the links from the "Open menu" button', async () => {
    const user = userEvent.setup();
    render(<Nav />);
    expect(screen.queryByRole("dialog")).toBeNull();
    await user.click(screen.getByRole("button", { name: "Open menu" }));
    const dialog = await screen.findByRole("dialog");
    for (const [label, href] of expectedLinks) {
      expect(within(dialog).getByRole("link", { name: label })).toHaveAttribute("href", href);
    }
    // nav links (in order) plus "Plan your occasion"
    expect(
      within(dialog)
        .getAllByRole("link")
        .map((a) => a.textContent?.trim())
        .filter((t) => !/plan your occasion/i.test(t ?? "")),
    ).toEqual(navLinks.map((l) => l.label));
    expect(within(dialog).getByRole("link", { name: /plan your occasion/i })).toHaveAttribute("href", "/#book");
  });

  it("closes the sheet when a link inside it is clicked", async () => {
    const user = userEvent.setup();
    render(<Nav />);
    await user.click(screen.getByRole("button", { name: "Open menu" }));
    const dialog = await screen.findByRole("dialog");
    await user.click(within(dialog).getByRole("link", { name: "Journal" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it('closes the sheet when its "Plan your occasion" link is clicked', async () => {
    const user = userEvent.setup();
    render(<Nav />);
    await user.click(screen.getByRole("button", { name: "Open menu" }));
    const dialog = await screen.findByRole("dialog");
    await user.click(within(dialog).getByRole("link", { name: /plan your occasion/i }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("removes the scroll listener on unmount", () => {
    const addSpy = vi.spyOn(window, "addEventListener");
    const removeSpy = vi.spyOn(window, "removeEventListener");
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    const { unmount } = render(<Nav />);
    const added = addSpy.mock.calls.find(([type]) => type === "scroll");
    expect(added).toBeDefined();
    unmount();
    const removed = removeSpy.mock.calls.find(([type]) => type === "scroll");
    expect(removed?.[1]).toBe(added?.[1]);
    setScrollY(300);
    fireEvent.scroll(window);
    expect(errorSpy).not.toHaveBeenCalled();
  });
});
