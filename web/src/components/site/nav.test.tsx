import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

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

function expectTransparent() {
  expect(header()).toHaveClass("bg-transparent", "text-cream");
  expect(header()).not.toHaveClass("text-ink");
  expect(header()).not.toHaveClass("backdrop-blur");
}

function expectSolid() {
  expect(header()).toHaveClass("bg-paper/85", "backdrop-blur", "text-ink");
  expect(header()).not.toHaveClass("bg-transparent");
  expect(header()).not.toHaveClass("text-cream");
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

  it('is transparent with cream text on "/" at scrollY 0', () => {
    render(<Nav />);
    expectTransparent();
  });

  it("switches to the solid paper/blur/ink style after scrolling past 40px", () => {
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
      "Retreat",
      "Experiences",
      "Gallery",
      "Kitchen",
      "Contact",
    ]);
    expect(within(nav).queryByRole("link", { name: "Location" })).toBeNull();
    expectedLinks.forEach(([label, href], i) => {
      expect(links[i]).toHaveTextContent(label);
      expect(links[i]).toHaveAttribute("href", href);
    });
  });

  it('renders a "Book a stay" link to "/#book"', () => {
    render(<Nav />);
    expect(screen.getByRole("link", { name: /book a stay/i })).toHaveAttribute("href", "/#book");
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
    expect(within(dialog).queryByRole("link", { name: "Location" })).toBeNull();
    // nav links (in order) plus "Book a stay"
    expect(
      within(dialog)
        .getAllByRole("link")
        .map((a) => a.textContent?.trim())
        .filter((t) => !/book a stay/i.test(t ?? "")),
    ).toEqual(navLinks.map((l) => l.label));
    expect(within(dialog).getByRole("link", { name: /book a stay/i })).toHaveAttribute("href", "/#book");
  });

  it("closes the sheet when a link inside it is clicked", async () => {
    const user = userEvent.setup();
    render(<Nav />);
    await user.click(screen.getByRole("button", { name: "Open menu" }));
    const dialog = await screen.findByRole("dialog");
    await user.click(within(dialog).getByRole("link", { name: "Kitchen" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it('closes the sheet when its "Book a stay" link is clicked', async () => {
    const user = userEvent.setup();
    render(<Nav />);
    await user.click(screen.getByRole("button", { name: "Open menu" }));
    const dialog = await screen.findByRole("dialog");
    await user.click(within(dialog).getByRole("link", { name: /book a stay/i }));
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
