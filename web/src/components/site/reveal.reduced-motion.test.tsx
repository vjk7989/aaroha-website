import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { Reveal } from "@/components/site/reveal";

// framer-motion reads prefers-reduced-motion once per module instance and caches it,
// so the mock must be installed before the first render in this file (own module graph).
Object.defineProperty(window, "matchMedia", {
  configurable: true,
  writable: true,
  value: vi.fn((query: string) => ({
    matches: query.includes("prefers-reduced-motion"),
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

describe("Reveal with prefers-reduced-motion: reduce", () => {
  it("renders children", () => {
    render(
      <Reveal>
        <span>calm</span>
      </Reveal>,
    );
    expect(screen.getByText("calm")).toBeInTheDocument();
  });

  it("does not apply the 24px vertical offset", () => {
    render(
      <Reveal>
        <span>calm</span>
      </Reveal>,
    );
    const wrapper = screen.getByText("calm").parentElement as HTMLElement;
    expect(wrapper.style.transform).not.toMatch(/translateY\(24px\)/);
  });
});
