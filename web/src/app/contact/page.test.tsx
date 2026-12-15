import { describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import ContactPage, { metadata } from "@/app/contact/page";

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

describe("Contact page metadata", () => {
  it('title is "Contact & Bookings" (layout template appends " · Aaroha")', () => {
    expect(metadata.title).toBe("Contact & Bookings");
  });

  it('canonical is "/contact/"', () => {
    expect(metadata.alternates?.canonical).toBe("/contact/");
  });

  it("description is set, at most 160 chars, and has no Nakshatra", () => {
    const d = String(metadata.description ?? "");
    expect(d.length).toBeGreaterThan(0);
    expect(d.length).toBeLessThanOrEqual(160);
    expect(d).not.toMatch(/nakshatra/i);
  });
});

describe("Contact page", () => {
  it('renders exactly one h1 "Begin your ascent."', () => {
    render(<ContactPage />);
    const h1s = screen.getAllByRole("heading", { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent("Begin your ascent.");
  });

  it('the PageHero description\'s first sentence names "Aaroha" and "Anekal, Bengaluru" (ADR-17)', () => {
    render(<ContactPage />);
    const h1 = screen.getByRole("heading", { level: 1 });
    const desc = h1.nextElementSibling as HTMLElement | null;
    expect(desc?.tagName).toBe("P");
    const text = desc!.textContent!.replace(/\s+/g, " ").trim();
    const first = text.split(/(?<=[.!?])\s+(?=[A-Z])/)[0];
    expect(first).toContain("Aaroha");
    expect(first).toContain("Anekal, Bengaluru");
    expect(first).toMatch(/Aaroha, an event estate in Anekal, Bengaluru/);
  });

  it("has a tel:+919742722000 link", () => {
    render(<ContactPage />);
    const tels = screen
      .getAllByRole("link")
      .filter((a) => a.getAttribute("href") === "tel:+919742722000");
    expect(tels.length).toBeGreaterThanOrEqual(1);
  });

  it("has a wa.me link opening in a new tab", () => {
    render(<ContactPage />);
    const wa = screen
      .getAllByRole("link")
      .filter((a) => (a.getAttribute("href") ?? "").startsWith("https://wa.me/919742722000"));
    expect(wa.length).toBeGreaterThanOrEqual(1);
    expect(wa.some((a) => a.getAttribute("target") === "_blank")).toBe(true);
  });

  it('has no "mailto:" anywhere', () => {
    const { container } = render(<ContactPage />);
    expect(container.querySelector('a[href^="mailto:"]')).toBeNull();
    expect(container.innerHTML).not.toContain("mailto:");
  });

  it("lists 3 steps in order with their numbers", () => {
    render(<ContactPage />);
    const steps = screen.getByRole("heading", { level: 2, name: "Three steps to your date" });
    const ol = steps.parentElement!.querySelector("ol")!;
    const titles = within(ol)
      .getAllByRole("heading", { level: 3 })
      .map((h) => h.textContent);
    expect(titles).toEqual([
      "Tell us your occasion",
      "Send it on WhatsApp",
      "We confirm & plan",
    ]);
  });

  it("embeds the contact form with no email field", () => {
    render(<ContactPage />);
    expect(screen.getAllByRole("button", { name: /send on whatsapp/i }).length).toBeGreaterThanOrEqual(1);
    expect(screen.queryByLabelText(/email/i)).toBeNull();
  });
});
