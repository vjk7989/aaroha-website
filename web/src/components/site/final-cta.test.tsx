import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { FinalCta } from "@/components/site/final-cta";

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

describe("FinalCta", () => {
  it('renders the h2 "Your stay is waiting"', () => {
    render(<FinalCta />);
    const h2s = screen.getAllByRole("heading", { level: 2 });
    expect(h2s).toHaveLength(1);
    expect(h2s[0]).toHaveTextContent("Your stay is waiting");
  });

  it("renders no h1", () => {
    render(<FinalCta />);
    expect(screen.queryAllByRole("heading", { level: 1 })).toHaveLength(0);
  });

  it("renders the supporting line", () => {
    render(<FinalCta />);
    expect(screen.getByText("A hill, a home, and a sky full of stars.")).toBeInTheDocument();
  });

  it('links "Check availability" to /#book', () => {
    render(<FinalCta />);
    expect(screen.getByRole("link", { name: /check availability/i })).toHaveAttribute(
      "href",
      "/#book",
    );
  });

  it('links "Contact us" to /contact', () => {
    render(<FinalCta />);
    expect(screen.getByRole("link", { name: /contact us/i })).toHaveAttribute(
      "href",
      "/contact",
    );
  });

  it("renders exactly the two CTA links", () => {
    render(<FinalCta />);
    expect(screen.getAllByRole("link")).toHaveLength(2);
  });

  it("renders the svg mark", () => {
    const { container } = render(<FinalCta />);
    const mark = container.querySelector('svg[viewBox="0 0 400 400"]');
    expect(mark).not.toBeNull();
  });

  it("gives the background image a non-empty alt", () => {
    const { container } = render(<FinalCta />);
    const imgs = container.querySelectorAll("img");
    expect(imgs.length).toBeGreaterThan(0);
    imgs.forEach((img) => expect(img.getAttribute("alt")?.trim()).toBeTruthy());
  });
});
