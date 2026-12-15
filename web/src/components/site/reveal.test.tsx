import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { Reveal } from "@/components/site/reveal";

function mockMatchMedia(reduced: boolean) {
  const impl = (query: string) => ({
    matches: reduced && query.includes("prefers-reduced-motion"),
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  });
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    writable: true,
    value: vi.fn(impl),
  });
}

describe("Reveal", () => {
  const originalMatchMedia = window.matchMedia;
  afterEach(() => {
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      writable: true,
      value: originalMatchMedia,
    });
    vi.unstubAllGlobals();
  });

  it("renders children in the DOM before any intersection", () => {
    render(
      <Reveal>
        <p>Hidden valley</p>
      </Reveal>,
    );
    expect(screen.getByText("Hidden valley")).toBeInTheDocument();
  });

  it("applies className to the wrapper", () => {
    render(
      <Reveal className="reveal-x">
        <span>child</span>
      </Reveal>,
    );
    expect(screen.getByText("child").parentElement).toHaveClass("reveal-x");
  });

  it("renders multiple children and an empty-string child without crashing", () => {
    render(
      <Reveal>
        <span>one</span>
        {""}
        <span>two</span>
      </Reveal>,
    );
    expect(screen.getByText("one")).toBeInTheDocument();
    expect(screen.getByText("two")).toBeInTheDocument();
  });

  it("renders null children without crashing", () => {
    const { container } = render(<Reveal className="empty">{null}</Reveal>);
    expect(container.querySelector(".empty")).toBeInTheDocument();
  });

  it("accepts a delay prop", () => {
    render(
      <Reveal delay={0.3}>
        <span>delayed</span>
      </Reveal>,
    );
    expect(screen.getByText("delayed")).toBeInTheDocument();
  });

  describe("with prefers-reduced-motion", () => {
    beforeEach(() => mockMatchMedia(true));

    it("still renders children", () => {
      render(
        <Reveal>
          <span>calm</span>
        </Reveal>,
      );
      expect(screen.getByText("calm")).toBeInTheDocument();
    });
  });

  describe("without reduced motion", () => {
    beforeEach(() => mockMatchMedia(false));

    it("renders children", () => {
      render(
        <Reveal>
          <span>moving</span>
        </Reveal>,
      );
      expect(screen.getByText("moving")).toBeInTheDocument();
    });

    it("starts offset by 24px (content stays in the DOM, only visually shifted)", () => {
      render(
        <Reveal>
          <span>offset</span>
        </Reveal>,
      );
      const wrapper = screen.getByText("offset").parentElement as HTMLElement;
      expect(wrapper.style.transform).toMatch(/translateY\(24px\)/);
    });
  });

  it("does not crash in jsdom (setup provides an IntersectionObserver stub) and keeps children while never intersecting", () => {
    expect(typeof IntersectionObserver).toBe("function");
    expect(() =>
      render(
        <Reveal>
          <span>no-io</span>
        </Reveal>,
      ),
    ).not.toThrow();
    expect(screen.getByText("no-io")).toBeInTheDocument();
  });
});
