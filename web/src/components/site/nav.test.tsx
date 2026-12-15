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
});
