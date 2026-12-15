import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { JsonLd } from "@/components/site/json-ld";
import { faqs } from "@/lib/faq";

type Node = Record<string, unknown>;

function renderGraph() {
  const { container } = render(<JsonLd />);
  const scripts = container.querySelectorAll('script[type="application/ld+json"]');
  const raw = scripts[0]?.innerHTML ?? "";
  return { scripts, raw, data: JSON.parse(raw) as { "@graph": Node[] } };
}

const hasType = (n: Node, t: string) =>
  Array.isArray(n["@type"]) ? (n["@type"] as string[]).includes(t) : n["@type"] === t;

function collectKeys(v: unknown, out = new Set<string>()): Set<string> {
  if (Array.isArray(v)) v.forEach((x) => collectKeys(x, out));
  else if (v && typeof v === "object")
    for (const [k, x] of Object.entries(v)) {
      out.add(k);
      collectKeys(x, out);
    }
  return out;
}

describe("JsonLd", () => {
  it("renders exactly one ld+json script whose JSON parses", () => {
    const { scripts, raw } = renderGraph();
    expect(scripts).toHaveLength(1);
    expect(() => JSON.parse(raw)).not.toThrow();
  });

  it("has an EventVenue (also LocalBusiness) with the real contact and capacity facts", () => {
    const { data } = renderGraph();
    const venue = data["@graph"].find((n) => hasType(n, "EventVenue"));
    expect(venue).toBeDefined();
    expect(venue!.name).toBe("Aaroha");
    expect(venue!.telephone).toBe("+91 97427 22000");
    expect(venue!.maximumAttendeeCapacity).toBe(50);
    const address = venue!.address as Node;
    expect(address.addressLocality).toBe("Anekal");
    expect(address.addressCountry).toBe("IN");
  });

  it("all url/image/@id values are absolute https URLs", () => {
    const { data } = renderGraph();
    for (const n of data["@graph"]) {
      for (const k of ["url", "image", "@id"]) {
        if (n[k] !== undefined) expect(String(n[k]), k).toMatch(/^https:\/\//);
      }
    }
  });

  it("has a WebSite node", () => {
    const { data } = renderGraph();
    expect(data["@graph"].some((n) => hasType(n, "WebSite"))).toBe(true);
  });

  it("has an FAQPage whose questions match faqs in order", () => {
    const { data } = renderGraph();
    const page = data["@graph"].find((n) => hasType(n, "FAQPage"));
    expect(page).toBeDefined();
    const main = page!.mainEntity as Node[];
    expect(main).toHaveLength(faqs.length);
    expect(main.map((q) => q.name)).toEqual(faqs.map((f) => f.q));
    main.forEach((q, i) => {
      expect(q["@type"]).toBe("Question");
      expect((q.acceptedAnswer as Node).text).toBe(faqs[i].a);
    });
  });

  describe("disambiguation (ADR-17)", () => {
    const venue = () => renderGraph().data["@graph"].find((n) => hasType(n, "EventVenue"))!;

    it('alternateName is "Aaroha Estate, Anekal"', () => {
      expect(venue().alternateName).toBe("Aaroha Estate, Anekal");
    });

    it("disambiguatingDescription names Anekal, Bengaluru, Karnataka, India", () => {
      const d = String(venue().disambiguatingDescription ?? "");
      expect(d.length).toBeGreaterThan(0);
      expect(d).toContain("Anekal, Bengaluru, Karnataka, India");
    });

    it('description starts "Aaroha is a private event and wellness estate in Anekal, Bengaluru"', () => {
      expect(String(venue().description)).toMatch(
        /^Aaroha is a private event and wellness estate in Anekal, Bengaluru/,
      );
    });

    it("keeps the name exactly Aaroha (the disambiguation lives in the other fields)", () => {
      expect(venue().name).toBe("Aaroha");
    });

    it("the FAQPage has 13 questions and ends with the booking question", () => {
      const page = renderGraph().data["@graph"].find((n) => hasType(n, "FAQPage"))!;
      const main = page.mainEntity as Node[];
      expect(main).toHaveLength(13);
      expect(main[main.length - 1].name).toBe("How do I book Aaroha?");
      expect(main.map((q) => q.name)).toContain("How much does it cost to book Aaroha?");
    });

    it("has no price, offer or currency keys", () => {
      const keys = collectKeys(renderGraph().data);
      for (const k of ["priceRange", "offers", "price", "priceCurrency", "currenciesAccepted"]) {
        expect(keys.has(k), k).toBe(false);
      }
      expect(renderGraph().raw).not.toContain("\u20b9");
    });
  });

  it("invents no facts: no email, aggregateRating, review, geo or postalCode keys", () => {
    const keys = collectKeys(renderGraph().data);
    for (const k of ["email", "aggregateRating", "review", "geo", "postalCode"]) {
      expect(keys.has(k), k).toBe(false);
    }
  });

  it('escapes "<" so the script text has no raw "<" or "</script"', () => {
    const { raw } = renderGraph();
    expect(raw).not.toContain("<");
    expect(raw.toLowerCase()).not.toContain("</script");
  });

  it("has no Nakshatra and no mailto anywhere in the graph", () => {
    const { raw } = renderGraph();
    expect(raw).not.toMatch(/nakshatra/i);
    expect(raw).not.toContain("mailto:");
  });
});
