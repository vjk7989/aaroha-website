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

  it("contains no Nakshatra text and no mailto: link anywhere", () => {
    const { container } = render(<Footer />);
    expect(container.textContent).not.toMatch(/nakshatra/i);
    expect(container.innerHTML).not.toMatch(/nakshatra/i);
    expect(container.innerHTML).not.toContain("mailto:");
    expect(container.querySelector('a[href^="mailto:"]')).toBeNull();
  });
});
