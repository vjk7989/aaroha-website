import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { Footer } from "@/components/site/footer";
import { navLinks, site } from "@/lib/site";

describe("Footer", () => {
  it("renders a contentinfo landmark on a footer element", () => {
    render(<Footer />);
    const footer = screen.getByRole("contentinfo");
    expect(footer.tagName).toBe("FOOTER");
  });

  it("renders no h1", () => {
    render(<Footer />);
    expect(screen.queryAllByRole("heading", { level: 1 })).toHaveLength(0);
  });

  it("renders a mailto link whose href is exactly mailto:<site.email>", () => {
    render(<Footer />);
    const link = screen.getByRole("link", { name: site.email });
    expect(link).toHaveAttribute("href", `mailto:${site.email}`);
    expect(site.email.trim()).not.toBe("");
  });

  it("renders the phone", () => {
    render(<Footer />);
    expect(screen.getByText(site.phone)).toBeInTheDocument();
  });

  it("renders both address lines inside an address element", () => {
    const { container } = render(<Footer />);
    const address = container.querySelector("address") as HTMLElement;
    expect(address).not.toBeNull();
    expect(site.address).toHaveLength(2);
    for (const line of site.address) {
      expect(within(address).getByText(line)).toBeInTheDocument();
    }
  });

  it("renders Instagram and WhatsApp links", () => {
    render(<Footer />);
    for (const s of site.socials) {
      expect(screen.getByRole("link", { name: s.label })).toHaveAttribute("href", s.href);
    }
    expect(screen.getByRole("link", { name: "Instagram" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "WhatsApp" })).toBeInTheDocument();
  });

  it("renders all 5 nav links with their hrefs", () => {
    render(<Footer />);
    expect(navLinks).toHaveLength(5);
    // next/link strips a non-root trailing slash when __NEXT_TRAILING_SLASH is unset (vitest);
    // the build sets it from next.config trailingSlash.
    const renderedHref = (href: string) => href.replace(/(.)\/(?=[?#]|$)/, "$1");
    for (const l of navLinks) {
      expect(screen.getByRole("link", { name: l.label })).toHaveAttribute("href", renderedHref(l.href));
    }
    expect(screen.queryByRole("link", { name: "Location" })).toBeNull();
  });

  it("renders exactly the expected number of links (mail + socials + nav)", () => {
    render(<Footer />);
    expect(screen.getAllByRole("link")).toHaveLength(1 + site.socials.length + navLinks.length);
  });

  it("renders the copyright line", () => {
    render(<Footer />);
    expect(screen.getByText("© 2027 Nakshatra Wellness Retreat")).toBeInTheDocument();
  });

  it('renders "Powered by STORIES" (tolerant of split elements)', () => {
    render(<Footer />);
    const footer = screen.getByRole("contentinfo");
    expect(footer.textContent?.replace(/\s+/g, " ")).toMatch(/Powered by\s*STORIES/);
    const matches = screen.getAllByText((_, el) => {
      const text = el?.textContent?.replace(/\s+/g, " ").trim() ?? "";
      if (!/^Powered by\s*STORIES$/.test(text)) return false;
      // deepest element whose full text matches
      return !Array.from(el?.children ?? []).some((c) =>
        /^Powered by\s*STORIES$/.test(c.textContent?.replace(/\s+/g, " ").trim() ?? ""),
      );
    });
    expect(matches).toHaveLength(1);
  });
});
