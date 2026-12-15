import { describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";

vi.mock("next/image", () => ({
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  default: ({ fill: _f, priority: _p, ...props }: Record<string, unknown>) => <img {...props} />,
}));

import { Footer } from "@/components/site/footer";
import { navLinks } from "@/lib/site";

// next/link strips a non-root trailing slash when __NEXT_TRAILING_SLASH is unset (vitest).
const renderedHref = (href: string) => href.replace(/(.)\/(?=[?#]|$)/, "$1");

function footer() {
  return screen.getByRole("contentinfo");
}

describe("Footer", () => {
  it("renders a contentinfo footer", () => {
    render(<Footer />);
    expect(footer().tagName).toBe("FOOTER");
  });

  it("shows the Aaroha logo", () => {
    render(<Footer />);
    const logo = within(footer()).getByRole("img", { name: "Aaroha" });
    expect(logo.getAttribute("src")).toMatch(/logo-(light|dark)\.png/);
  });

  it("shows the phone number as a tel: link without spaces", () => {
    render(<Footer />);
    const tel = within(footer()).getByRole("link", { name: "+91 97427 22000" });
    expect(tel).toHaveAttribute("href", "tel:+919742722000");
  });

  it("links to WhatsApp at wa.me/919742722000", () => {
    const { container } = render(<Footer />);
    const wa = Array.from(container.querySelectorAll("a")).filter((a) =>
      a.getAttribute("href")?.startsWith("https://wa.me/"),
    );
    expect(wa.length).toBeGreaterThan(0);
    for (const a of wa) expect(a.getAttribute("href")).toMatch(/^https:\/\/wa\.me\/919742722000(\?|$)/);
  });

  it("lists all 5 nav links with their hrefs", () => {
    render(<Footer />);
    expect(navLinks).toHaveLength(5);
    for (const l of navLinks) {
      const links = within(footer()).getAllByRole("link", { name: l.label });
      expect(links.some((a) => a.getAttribute("href") === renderedHref(l.href))).toBe(true);
    }
  });

  it('renders "© 2027 Aaroha"', () => {
    render(<Footer />);
    expect(within(footer()).getByText("© 2027 Aaroha")).toBeInTheDocument();
  });

  it('renders the "Stories & Xodeep" credit', () => {
    render(<Footer />);
    expect(within(footer()).getByText("Stories & Xodeep")).toBeInTheDocument();
  });

  it("renders the 4 columns Visit, Bookings, Follow, Explore", () => {
    render(<Footer />);
    const cols = within(footer())
      .getAllByRole("heading")
      .map((h) => h.textContent?.trim());
    expect(cols).toEqual(expect.arrayContaining(["Visit", "Bookings", "Follow", "Explore"]));
    expect(cols).toHaveLength(4);
  });

  it("orders the 4 column headings Explore, Bookings, Follow, Visit in DOM order (Layout v2 item 7)", () => {
    render(<Footer />);
    const cols = within(footer())
      .getAllByRole("heading")
      .map((h) => h.textContent?.trim());
    expect(cols).toEqual(["Explore", "Bookings", "Follow", "Visit"]);
    // each heading appears exactly once (no duplicated column)
    for (const name of ["Explore", "Bookings", "Follow", "Visit"]) {
      expect(within(footer()).getAllByRole("heading", { name })).toHaveLength(1);
    }
  });

  it("keeps the column headings at one level so the order is not split across levels", () => {
    render(<Footer />);
    const levels = within(footer())
      .getAllByRole("heading")
      .map((h) => h.tagName);
    expect(new Set(levels).size).toBe(1);
  });

  it("shows the location in an address element", () => {
    const { container } = render(<Footer />);
    expect(container.querySelector("address")).toHaveTextContent("Anekal, Bengaluru");
  });

  it("shows the tagline", () => {
    render(<Footer />);
    expect(within(footer()).getByText("An ascent into togetherness")).toBeInTheDocument();
  });

  it('renders the giant "AAROHA" wordmark as a decorative, aria-hidden non-heading', () => {
    render(<Footer />);
    const mark = within(footer()).getByText("AAROHA");
    expect(mark).toHaveAttribute("aria-hidden", "true");
    expect(mark.tagName).not.toMatch(/^H[1-6]$/);
    expect(mark.closest("h1,h2,h3,h4,h5,h6")).toBeNull();
    expect(mark.className).toMatch(/text-\[clamp\(/);
    // hidden from the a11y tree: no heading or text role exposes it
    expect(within(footer()).queryByRole("heading", { name: "AAROHA" })).toBeNull();
  });

  it("renders no h1 or h2 (the footer must not compete with page headings)", () => {
    render(<Footer />);
    expect(within(footer()).queryByRole("heading", { level: 1 })).toBeNull();
    expect(within(footer()).queryByRole("heading", { level: 2 })).toBeNull();
  });

  it("opens WhatsApp links in a new tab with noopener", () => {
    render(<Footer />);
    const wa = within(footer()).getByRole("link", { name: "WhatsApp us" });
    expect(wa).toHaveAttribute("target", "_blank");
    expect(wa.getAttribute("rel")).toContain("noopener");
  });

  it("contains no Nakshatra text and no mailto: link anywhere", () => {
    const { container } = render(<Footer />);
    expect(container.textContent).not.toMatch(/nakshatra/i);
    expect(container.innerHTML).not.toMatch(/nakshatra/i);
    expect(container.innerHTML).not.toContain("mailto:");
    expect(container.querySelector('a[href^="mailto:"]')).toBeNull();
  });

  // ADR-18: 44px tap targets on the contact links (were 20px).
  it("gives the phone link min-h-11", () => {
    render(<Footer />);
    expect(within(footer()).getByRole("link", { name: "+91 97427 22000" })).toHaveClass("min-h-11");
  });

  it("gives every WhatsApp link min-h-11", () => {
    const { container } = render(<Footer />);
    const wa = Array.from(container.querySelectorAll<HTMLAnchorElement>('a[href^="https://wa.me/"]'));
    expect(wa.length).toBeGreaterThan(0);
    for (const a of wa) expect(a).toHaveClass("min-h-11");
  });
});
