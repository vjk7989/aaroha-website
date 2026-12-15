import { describe, expect, it } from "vitest";
import { testimonials } from "@/lib/testimonials";

describe("testimonials data (ADR-11: no fabricated social proof)", () => {
  it("is an array", () => {
    expect(Array.isArray(testimonials)).toBe(true);
  });

  it("is empty until real guest words exist", () => {
    expect(testimonials).toHaveLength(0);
  });
});
