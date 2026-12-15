import { describe, expect, it } from "vitest";
import { buildEnquiryMailto, validateEnquiry, type Enquiry } from "@/lib/contact";
import { site } from "@/lib/site";

const valid: Enquiry = {
  name: "Asha",
  email: "asha@example.com",
  phone: "",
  dates: "",
  message: "Two nights in March please.",
};

const enq = (over: Partial<Enquiry> = {}): Enquiry => ({ ...valid, ...over });

describe("validateEnquiry", () => {
  it("returns {} with no keys for a fully valid input", () => {
    const errs = validateEnquiry(valid);
    expect(errs).toEqual({});
    expect(Object.keys(errs)).toHaveLength(0);
  });

  it("returns all three exact messages for empty input", () => {
    expect(
      validateEnquiry({ name: "", email: "", phone: "", dates: "", message: "" }),
    ).toEqual({
      name: "Please tell us your name",
      email: "Please enter a valid email",
      message: "Please add a short message",
    });
  });

  it("treats a whitespace-only name as invalid", () => {
    expect(validateEnquiry(enq({ name: "   \t\n " }))).toEqual({
      name: "Please tell us your name",
    });
  });

  it("treats a whitespace-only message as invalid", () => {
    expect(validateEnquiry(enq({ message: " \n\n  " }))).toEqual({
      message: "Please add a short message",
    });
  });

  it("accepts a single non-space character name and message (boundary)", () => {
    expect(validateEnquiry(enq({ name: "A", message: "x" }))).toEqual({});
  });

  it.each(["a@b", "a b@c.com", "@c.com", "a@.com", "a@b.", "abc", "a@@b.com", "   "])(
    "rejects invalid email %j",
    (email) => {
      expect(validateEnquiry(enq({ email }))).toEqual({
        email: "Please enter a valid email",
      });
    },
  );

  it.each(["a@b.co", "guest@example.co.in", " guest@example.co.in ", "\tx@y.io\n"])(
    "accepts valid email %j (trimmed)",
    (email) => {
      expect(validateEnquiry(enq({ email }))).toEqual({});
    },
  );

  it("never produces errors for phone or dates, whatever their content", () => {
    for (const v of ["", "   ", "not a phone", "!!!", "x".repeat(500)]) {
      const errs = validateEnquiry(enq({ phone: v, dates: v }));
      expect(errs).toEqual({});
      expect(errs).not.toHaveProperty("phone");
      expect(errs).not.toHaveProperty("dates");
    }
  });

  it("does not report phone/dates keys even when other fields are invalid", () => {
    const errs = validateEnquiry({ name: "", email: "", phone: "", dates: "", message: "" });
    expect(Object.keys(errs).sort()).toEqual(["email", "message", "name"]);
  });
});

function parse(mailto: string) {
  expect(mailto.startsWith(`mailto:${site.email}?`)).toBe(true);
  const query = mailto.slice(mailto.indexOf("?") + 1);
  const params = new URLSearchParams(query);
  return { query, params };
}

describe("buildEnquiryMailto", () => {
  it("targets stay@nakshatra.retreat with subject then body", () => {
    const url = buildEnquiryMailto(valid);
    expect(site.email).toBe("stay@nakshatra.retreat");
    expect(url).toMatch(/^mailto:stay@nakshatra\.retreat\?subject=[^&]*&body=[^&]*$/);
  });

  it('uses the subject "Stay enquiry — <name>" (trimmed name)', () => {
    const { params } = parse(buildEnquiryMailto(enq({ name: "  Asha  " })));
    expect(params.get("subject")).toBe("Stay enquiry — Asha");
  });

  it("encodes with encodeURIComponent: %20 not + for spaces, and round-trips", () => {
    const v = enq({ name: "Asha Rao", message: "Hello there friend" });
    const url = buildEnquiryMailto(v);
    expect(url).not.toContain("+");
    expect(url).toContain("%20");
    const subjectRaw = url.match(/subject=([^&]*)/)![1];
    expect(subjectRaw).toBe(encodeURIComponent("Stay enquiry — Asha Rao"));
    expect(decodeURIComponent(subjectRaw)).toBe("Stay enquiry — Asha Rao");
    const bodyRaw = url.match(/body=([^&]*)/)![1];
    expect(decodeURIComponent(bodyRaw)).toBe(
      "Name: Asha Rao\nEmail: asha@example.com\n\nHello there friend",
    );
  });

  it("omits Phone and Dates lines when empty or whitespace-only", () => {
    const { params } = parse(buildEnquiryMailto(enq({ phone: "  ", dates: "" })));
    const body = params.get("body")!;
    expect(body).toBe("Name: Asha\nEmail: asha@example.com\n\nTwo nights in March please.");
    expect(body).not.toContain("Phone:");
    expect(body).not.toContain("Dates:");
  });

  it("includes Phone and Dates lines (trimmed) when given, before the blank line", () => {
    const { params } = parse(
      buildEnquiryMailto(enq({ phone: " +91 98765 43210 ", dates: " 12–14 March " })),
    );
    expect(params.get("body")).toBe(
      "Name: Asha\nEmail: asha@example.com\nPhone: +91 98765 43210\nDates: 12–14 March\n\nTwo nights in March please.",
    );
  });

  it("includes only Phone when dates is empty, and only Dates when phone is empty", () => {
    const p = parse(buildEnquiryMailto(enq({ phone: "123" }))).params.get("body")!;
    expect(p).toContain("Phone: 123");
    expect(p).not.toContain("Dates:");
    const d = parse(buildEnquiryMailto(enq({ dates: "May" }))).params.get("body")!;
    expect(d).toContain("Dates: May");
    expect(d).not.toContain("Phone:");
  });

  it("trims the email in the body", () => {
    const body = parse(buildEnquiryMailto(enq({ email: " guest@example.co.in " }))).params.get(
      "body",
    )!;
    expect(body).toContain("Email: guest@example.co.in\n");
  });

  it("cannot be injected with & ? # = or newlines: exactly subject and body params", () => {
    const evil = "x&cc=evil@bad.com?bcc=b@b.com#frag=1\r\nTo: z@z.com";
    const v: Enquiry = {
      name: evil,
      email: "a@b.co&to=c@d.com",
      phone: "1&body=pwn",
      dates: "#?=&",
      message: `hi\n&subject=override\n${evil}`,
    };
    const url = buildEnquiryMailto(v);
    expect(url).not.toContain("#");
    const { query, params } = parse(url);
    expect(query.split("&")).toHaveLength(2);
    expect([...params.keys()]).toEqual(["subject", "body"]);
    expect(params.getAll("subject")).toHaveLength(1);
    expect(params.getAll("body")).toHaveLength(1);
    expect(params.get("subject")).toBe(`Stay enquiry — ${evil.trim()}`);
    expect(params.get("body")).toBe(
      [
        `Name: ${evil.trim()}`,
        "Email: a@b.co&to=c@d.com",
        "Phone: 1&body=pwn",
        "Dates: #?=&",
        "",
        `hi\n&subject=override\n${evil}`.trim(),
      ].join("\n"),
    );
  });

  it("parses with the WHATWG URL parser to the same two params", () => {
    const url = new URL(
      buildEnquiryMailto(enq({ name: "a=b&c", message: "d?e#f" })),
    );
    expect(url.protocol).toBe("mailto:");
    expect(url.pathname).toBe("stay@nakshatra.retreat");
    expect(url.hash).toBe("");
    expect([...url.searchParams.keys()]).toEqual(["subject", "body"]);
    expect(url.searchParams.get("subject")).toBe("Stay enquiry — a=b&c");
  });
});
