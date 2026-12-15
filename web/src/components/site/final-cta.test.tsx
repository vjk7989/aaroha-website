import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";

vi.mock("next/image", () => ({
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  default: ({ fill: _f, priority: _p, ...props }: Record<string, unknown>) => <img {...props} />,
}));

import { FinalCta } from "@/components/site/final-cta";

describe("FinalCta", () => {
  it("renders exactly one h2 and no h1", () => {
    render(<FinalCta />);
    expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(1);
    expect(screen.queryByRole("heading", { level: 1 })).toBeNull();
  });

  it('links "Plan your occasion" to "/#book"', () => {
    render(<FinalCta />);
    expect(screen.getByRole("link", { name: /plan your occasion/i })).toHaveAttribute("href", "/#book");
  });

  it("links to WhatsApp at wa.me/919742722000 in a new tab safely", () => {
    const { container } = render(<FinalCta />);
    const wa = Array.from(container.querySelectorAll("a")).filter((a) =>
      a.getAttribute("href")?.includes("wa.me/"),
    );
    expect(wa).toHaveLength(1);
    expect(wa[0].getAttribute("href")).toMatch(/^https:\/\/wa\.me\/919742722000(\?|$)/);
    expect(wa[0]).toHaveAttribute("target", "_blank");
    expect(wa[0].getAttribute("rel")).toContain("noopener");
  });

  it("keeps every image decorative or described (none left without an alt)", () => {
    const { container } = render(<FinalCta />);
    container.querySelectorAll("img").forEach((img) => expect(img.hasAttribute("alt")).toBe(true));
  });

  it("contains no Nakshatra text and no mailto link", () => {
    const { container } = render(<FinalCta />);
    expect(container.innerHTML).not.toMatch(/nakshatra/i);
    expect(container.innerHTML).not.toContain("mailto:");
  });
});
