import { afterEach, describe, expect, it, vi } from "vitest";
import { createElement } from "react";
import { render } from "@testing-library/react";

vi.mock("next/image", () => ({
  default: ({ fill: _f, priority: _p, ...props }: Record<string, unknown>) => createElement("img", props),
}));

const BASE = "/nakshathra-website";

async function loadAsset() {
  vi.resetModules();
  return (await import("@/lib/asset")).asset;
}

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("asset", () => {
  it("prefixes NEXT_PUBLIC_BASE_PATH when set", async () => {
    vi.stubEnv("NEXT_PUBLIC_BASE_PATH", BASE);
    const asset = await loadAsset();
    expect(asset("/images/x.jpg")).toBe("/nakshathra-website/images/x.jpg");
  });

  it("reads the env at call time as well as import time", async () => {
    const asset = await loadAsset();
    vi.stubEnv("NEXT_PUBLIC_BASE_PATH", BASE);
    expect(asset("/images/x.jpg")).toBe("/nakshathra-website/images/x.jpg");
  });

  it("returns the path unchanged when the env is unset", async () => {
    vi.stubEnv("NEXT_PUBLIC_BASE_PATH", undefined);
    const asset = await loadAsset();
    expect(asset("/images/x.jpg")).toBe("/images/x.jpg");
  });

  it("returns the path unchanged when the env is empty", async () => {
    vi.stubEnv("NEXT_PUBLIC_BASE_PATH", "");
    const asset = await loadAsset();
    expect(asset("/images/x.jpg")).toBe("/images/x.jpg");
  });

  it("does not produce a double slash with the configured base path", async () => {
    vi.stubEnv("NEXT_PUBLIC_BASE_PATH", BASE);
    const asset = await loadAsset();
    expect(asset("/images/x.jpg")).not.toContain("//");
  });

  it("does not produce a double slash when the base path has a trailing slash", async () => {
    vi.stubEnv("NEXT_PUBLIC_BASE_PATH", `${BASE}/`);
    const asset = await loadAsset();
    expect(asset("/images/x.jpg")).toBe("/nakshathra-website/images/x.jpg");
  });

  it("handles an empty path without throwing", async () => {
    vi.stubEnv("NEXT_PUBLIC_BASE_PATH", "");
    const asset = await loadAsset();
    expect(asset("")).toBe("");
  });
});

describe("components use the prefixed asset src", () => {
  it("Hero renders an img whose src starts with the base path", async () => {
    vi.stubEnv("NEXT_PUBLIC_BASE_PATH", BASE);
    vi.resetModules();
    const { Hero } = await import("@/components/site/hero");
    const { container } = render(createElement(Hero));
    const imgs = Array.from(container.querySelectorAll("img"));
    expect(imgs.length).toBeGreaterThan(0);
    for (const img of imgs) {
      expect(img.getAttribute("src")).toMatch(/^\/nakshathra-website\/(images|brand)\//);
    }
  }, 20_000);

  it("Hero renders an unprefixed src when the base path is empty", async () => {
    vi.stubEnv("NEXT_PUBLIC_BASE_PATH", "");
    vi.resetModules();
    const { Hero } = await import("@/components/site/hero");
    const { container } = render(createElement(Hero));
    expect(container.querySelector("img")?.getAttribute("src")).toMatch(/^\/images\//);
  }, 20_000);
});
