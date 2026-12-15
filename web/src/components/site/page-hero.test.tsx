import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";

vi.mock("next/image", () => ({
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  default: ({ fill: _f, priority: _p, ...props }: Record<string, unknown>) => <img {...props} />,
}));

import { PageHero } from "@/components/site/page-hero";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("PageHero", () => {
  it("renders exactly one h1 with the title", () => {
    render(<PageHero eyebrow="Contact" title="Talk to us" />);
    const h1s = screen.getAllByRole("heading", { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent("Talk to us");
    expect(screen.getAllByRole("heading")).toHaveLength(1);
  });

  it("renders the eyebrow with a gold dot", () => {
    render(<PageHero eyebrow="Gallery" title="T" />);
    const eyebrow = screen.getByText("Gallery");
    expect(eyebrow.querySelector("span.bg-gold.rounded-full")).not.toBeNull();
  });

  it("renders the description when given", () => {
    render(<PageHero eyebrow="E" title="T" description="A short line." />);
    expect(screen.getByText("A short line.").tagName).toBe("P");
  });

  it("renders no paragraph when description is absent", () => {
    const { container } = render(<PageHero eyebrow="E" title="T" />);
    expect(container.querySelector("p")).toBeNull();
  });

  it("renders no paragraph when description is an empty string", () => {
    const { container } = render(<PageHero eyebrow="E" title="T" description="" />);
    expect(container.querySelector("p")).toBeNull();
  });

  it("renders no image when image is absent", () => {
    const { container } = render(<PageHero eyebrow="E" title="T" />);
    expect(container.querySelector("img")).toBeNull();
  });

  it("renders the image with its alt inside a rounded card", () => {
    render(<PageHero eyebrow="E" title="T" image="/images/hall.jpg" imageAlt="The hall" />);
    const img = screen.getByRole("img", { name: "The hall" });
    expect(img.getAttribute("src")).toBe("/images/hall.jpg");
    expect(img.parentElement).toHaveClass("rounded-[24px]", "overflow-hidden");
  });

  it("prefixes the image src with NEXT_PUBLIC_BASE_PATH", () => {
    vi.stubEnv("NEXT_PUBLIC_BASE_PATH", "/aaroha-website/");
    render(<PageHero eyebrow="E" title="T" image="/images/hall.jpg" imageAlt="The hall" />);
    expect(screen.getByRole("img", { name: "The hall" })).toHaveAttribute(
      "src",
      "/aaroha-website/images/hall.jpg",
    );
  });

  it("defaults the image alt to empty (decorative) when imageAlt is omitted", () => {
    const { container } = render(<PageHero eyebrow="E" title="T" image="/images/hall.jpg" />);
    expect(container.querySelector("img")).toHaveAttribute("alt", "");
  });

  it("does not force the h1 to uppercase", () => {
    render(<PageHero eyebrow="E" title="Talk to us" />);
    expect(screen.getByRole("heading", { level: 1 })).not.toHaveClass("uppercase");
  });
});
