import { describe, expect, it, vi } from "vitest";
import { absoluteUrl, siteUrl } from "@/lib/seo";

vi.mock("next/font/google", () => {
  const font = () => ({ variable: "x", className: "x" });
  return { Playfair_Display: font, Cormorant_Garamond: font, Hanken_Grotesk: font };
});

describe("seo helpers", () => {
  it("siteUrl is the GitHub Pages base with no trailing slash", () => {
    expect(siteUrl).toBe("https://vjk7989.github.io/nakshathra-website");
    expect(siteUrl.endsWith("/")).toBe(false);
  });

  it("absoluteUrl gives the same result with or without a leading slash", () => {
    expect(absoluteUrl("/x")).toBe(`${siteUrl}/x`);
    expect(absoluteUrl("x")).toBe(`${siteUrl}/x`);
  });

  it("absoluteUrl never produces a double slash after the host", () => {
    for (const p of ["/x", "x", "/", "", "contact/", "/images/hero-villa.jpg"]) {
      expect(absoluteUrl(p).replace("https://", "")).not.toContain("//");
    }
  });

  it('absoluteUrl("/") ends with "/" (and so does the default)', () => {
    expect(absoluteUrl("/")).toBe(`${siteUrl}/`);
    expect(absoluteUrl()).toBe(`${siteUrl}/`);
  });

  it('absoluteUrl("") (empty input) still yields the site root', () => {
    expect(absoluteUrl("")).toBe(`${siteUrl}/`);
  });

  it("keeps a trailing slash and nested paths intact", () => {
    expect(absoluteUrl("/contact/")).toBe(`${siteUrl}/contact/`);
    expect(absoluteUrl("/#faq")).toBe(`${siteUrl}/#faq`);
  });
});

describe("root layout metadata", () => {
  it("metadataBase, title, description, openGraph, twitter and robots", async () => {
    const { metadata } = await import("@/app/layout");

    expect((metadata.metadataBase as URL).href.startsWith(siteUrl)).toBe(true);

    const title = metadata.title as { default: string; template: string };
    expect(title.template).toContain("%s");
    expect(title.template).toContain("Nakshatra");
    expect(title.default).toContain("Nandi Hills");

    const description = metadata.description as string;
    expect(description.length).toBeGreaterThanOrEqual(50);
    expect(description.length).toBeLessThanOrEqual(160);
    expect(description).toContain("Nandi Hills");

    const og = metadata.openGraph as {
      locale: string;
      type: string;
      images: { url: string; width: number; height: number }[];
    };
    expect(og.locale).toBe("en_IN");
    expect(og.type).toBe("website");
    const img = og.images.find((i) => String(i.url).endsWith("hero-villa.jpg"));
    expect(img).toBeDefined();
    expect(String(img!.url).startsWith(`${siteUrl}/`)).toBe(true);
    expect(img!.width).toBe(1201);
    expect(img!.height).toBe(880);

    expect((metadata.twitter as { card: string }).card).toBe("summary_large_image");
    expect((metadata.robots as { index: boolean }).index).toBe(true);
  });

  it("the contact page title fits the layout template", async () => {
    const { metadata } = await import("@/app/layout");
    const { template } = metadata.title as { template: string };
    expect(template.replace("%s", "Contact")).toBe("Contact · Nakshatra Wellness Retreat");
  });
});
