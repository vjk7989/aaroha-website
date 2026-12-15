import { describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import ContactPage, { metadata } from "@/app/contact/page";
import { site } from "@/lib/site";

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
  usePathname: () => "/contact",
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn() }),
}));

describe("Contact page", () => {
  it('exports metadata.title "Contact · Nakshatra Wellness Retreat"', () => {
    expect(metadata.title).toBe("Contact · Nakshatra Wellness Retreat");
  });

  it('renders exactly one h1 "Let\'s plan your stay."', () => {
    render(<ContactPage />);
    const h1s = screen.getAllByRole("heading", { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent("Let's plan your stay.");
  });

  it('renders an h2 "We\'d love to hear from you."', () => {
    render(<ContactPage />);
    expect(
      screen.getByRole("heading", { level: 2, name: "We'd love to hear from you." }),
    ).toBeInTheDocument();
  });

  it("links to site.email with a mailto href", () => {
    render(<ContactPage />);
    const links = screen
      .getAllByRole("link")
      .filter((a) => a.getAttribute("href") === `mailto:${site.email}`);
    expect(links.length).toBeGreaterThanOrEqual(1);
    expect(links.some((a) => a.textContent === site.email)).toBe(true);
  });

  it('shows "Replies within one working day."', () => {
    render(<ContactPage />);
    expect(screen.getByText("Replies within one working day.")).toBeInTheDocument();
  });

  it("lists the 3 steps in order with their numbers", () => {
    render(<ContactPage />);
    const howItWorks = screen.getByRole("heading", { level: 2, name: "How it works" });
    const ol = howItWorks.parentElement!.querySelector("ol")!;
    const titles = within(ol).getAllByRole("heading", { level: 3 }).map((h) => h.textContent);
    expect(titles).toEqual([
      "Send your enquiry",
      "We confirm availability & rates",
      "Arrive and unwind",
    ]);
    const items = within(ol).getAllByRole("listitem").filter((li) => /^0[1-3]/.test(li.textContent ?? ""));
    expect(items.map((li) => li.textContent!.slice(0, 2))).toEqual(["01", "02", "03"]);
    expect(items[0]).toHaveTextContent("Send your enquiry");
    expect(items[1]).toHaveTextContent("We confirm availability & rates");
    expect(items[2]).toHaveTextContent("Arrive and unwind");
  });

  it("embeds the contact form", () => {
    render(<ContactPage />);
    expect(screen.getByRole("button", { name: /send enquiry/i })).toBeInTheDocument();
  });
});
