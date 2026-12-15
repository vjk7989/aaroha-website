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

  it("has a Resort/LodgingBusiness with the real contact and stay facts", () => {
    const { data } = renderGraph();
    const resort = data["@graph"].find((n) => hasType(n, "Resort") || hasType(n, "LodgingBusiness"));
    expect(resort).toBeDefined();
    expect(resort!.telephone).toBe("+91 97427 22000");
    expect(typeof resort!.email).toBe("string");
    expect(resort!.email as string).toMatch(/@/);
    expect(resort!.checkinTime).toBe("14:00");
    expect(resort!.checkoutTime).toBe("11:00");
    expect(resort!.numberOfRooms).toBe(6);
    expect((resort!.address as Node).addressCountry).toBe("IN");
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

  it("invents no facts: no aggregateRating, review, geo or postalCode keys", () => {
    const keys = collectKeys(renderGraph().data);
    for (const k of ["aggregateRating", "review", "geo", "postalCode"]) {
      expect(keys.has(k), k).toBe(false);
    }
  });

  it('escapes "<" so the script text has no raw "<" or "</script"', () => {
    const { raw } = renderGraph();
    expect(raw).not.toContain("<");
    expect(raw.toLowerCase()).not.toContain("</script");
  });
});
