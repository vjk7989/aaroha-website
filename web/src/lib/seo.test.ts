import { beforeAll, describe, expect, it, vi } from "vitest";
import type { Metadata } from "next";
import { absoluteUrl, siteUrl } from "@/lib/seo";

vi.mock("next/font/google", () => {
  const font = () => ({ variable: "x", className: "x" });
  return { Cinzel: font, Playfair_Display: font, Inter: font };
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
  let metadata: Metadata;
  // The layout pulls in the whole client tree; the first import can be slow.
  beforeAll(async () => {
    ({ metadata } = await import("@/app/layout"));
  }, 60_000);

  it('title.default names "Private Event Estate" and "Bengaluru"; template "%s · Aaroha"', () => {
    expect((metadata.metadataBase as URL).href.startsWith(siteUrl)).toBe(true);
    const title = metadata.title as { default: string; template: string };
    expect(title.default).toContain("Private Event Estate");
    expect(title.default).toContain("Bengaluru");
    expect(title.template).toBe("%s · Aaroha");
    expect(JSON.stringify(metadata)).not.toMatch(/nakshatra wellness|nandi hills/i);
  });

  it('description is 50..160 chars and contains "private event estate in Bengaluru"', () => {
    const description = metadata.description as string;
    expect(description.length).toBeGreaterThanOrEqual(50);
    expect(description.length).toBeLessThanOrEqual(160);
    expect(description.toLowerCase()).toContain("private event estate in bengaluru");
  });

  it("openGraph: absolute estate-sunset.jpg 1024x768, locale en_IN, siteName Aaroha", () => {
    const og = metadata.openGraph as {
      locale: string;
      type: string;
      siteName: string;
      images: { url: string; width: number; height: number }[];
    };
    expect(og.locale).toBe("en_IN");
    expect(og.type).toBe("website");
    expect(og.siteName).toBe("Aaroha");
    const img = og.images.find((i) => String(i.url).endsWith("/images/estate-sunset.jpg"));
    expect(img).toBeDefined();
    expect(String(img!.url)).toBe(`${siteUrl}/images/estate-sunset.jpg`);
    expect(img!.width).toBe(1024);
    expect(img!.height).toBe(768);
  });

  it("twitter card and robots", () => {
    expect((metadata.twitter as { card: string }).card).toBe("summary_large_image");
    expect((metadata.robots as { index: boolean }).index).toBe(true);
  });

  it("the contact page title fits the layout template", () => {
    const { template } = metadata.title as { template: string };
    expect(template.replace("%s", "Contact & Bookings")).toBe("Contact & Bookings · Aaroha");
  });
});
