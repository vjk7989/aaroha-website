import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { About } from "@/components/site/about";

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

function headingLevels(container: HTMLElement) {
  return Array.from(container.querySelectorAll("h1,h2,h3,h4,h5,h6")).map((h) =>
    Number(h.tagName[1]),
  );
}

describe("About", () => {
  it('renders a section with id="retreat"', () => {
    const { container } = render(<About />);
    const section = container.querySelector("section");
    expect(section).not.toBeNull();
    expect(section).toHaveAttribute("id", "retreat");
  });

  it("renders the h2, eyebrow and kicker", () => {
    render(<About />);
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      "A home for slow living",
    );
    expect(screen.getByText("The retreat")).toBeInTheDocument();
    expect(screen.getByText("Mind · Body · Soul")).toBeInTheDocument();
  });

  it("renders both source paragraphs", () => {
    render(<About />);
    expect(
      screen.getByText(/^Set on a quiet rise above Chikkaballapur/),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/^Six en-suite rooms open onto private terraces/),
    ).toBeInTheDocument();
  });

  it("renders the three stats as value/label pairs in order", () => {
    const { container } = render(<About />);
    const dts = Array.from(container.querySelectorAll("dl dt")).map((n) => n.textContent?.trim());
    const dds = Array.from(container.querySelectorAll("dl dd")).map((n) => n.textContent?.trim());
    expect(dts).toEqual(["6", "G+1", "40 min"]);
    expect(dds).toEqual(["En-suite rooms", "Roof deck & observatory", "From BLR airport"]);
  });

  it("renders an image with non-empty alt text", () => {
    render(<About />);
    const imgs = screen.getAllByRole("img");
    expect(imgs.length).toBeGreaterThanOrEqual(1);
    for (const img of imgs) {
      expect(img.getAttribute("alt")?.trim()).toBeTruthy();
    }
  });

  it("has exactly one h2 and no h1", () => {
    render(<About />);
    expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(1);
    expect(screen.queryByRole("heading", { level: 1 })).toBeNull();
  });

  it("orders headings without skipping levels, starting at h2", () => {
    const { container } = render(<About />);
    const levels = headingLevels(container);
    expect(levels[0]).toBe(2);
    for (let i = 1; i < levels.length; i++) {
      expect(levels[i]).toBeLessThanOrEqual(levels[i - 1] + 1);
    }
  });
});
