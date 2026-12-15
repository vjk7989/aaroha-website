import { describe, expect, it } from "vitest";
import {
  buildBookingMailto,
  buildBookingWhatsApp,
  nightsBetween,
} from "@/lib/booking";

const PREFIX = "mailto:stay@nakshatra.retreat?";

function parse(mailto: string) {
  expect(mailto.startsWith(PREFIX)).toBe(true);
  const query = mailto.slice(PREFIX.length);
  // Split on raw "&" only: encoded values must not contain one.
  const parts = query.split("&");
  expect(parts).toHaveLength(2);
  const [s, b] = parts;
  expect(s.startsWith("subject=")).toBe(true);
  expect(b.startsWith("body=")).toBe(true);
  const rawSubject = s.slice("subject=".length);
  const rawBody = b.slice("body=".length);
  return {
    rawSubject,
    rawBody,
    subject: decodeURIComponent(rawSubject),
    body: decodeURIComponent(rawBody),
  };
}

describe("nightsBetween", () => {
  it("is 0 for the same day", () => {
    expect(nightsBetween(new Date(2026, 5, 10), new Date(2026, 5, 10))).toBe(0);
  });

  it("is 0 for the same calendar day at different times", () => {
    expect(
      nightsBetween(new Date(2026, 5, 10, 0, 1), new Date(2026, 5, 10, 23, 59)),
    ).toBe(0);
  });

  it("counts calendar nights, not 24h blocks", () => {
    expect(
      nightsBetween(new Date(2026, 5, 10, 23, 0), new Date(2026, 5, 11, 1, 0)),
    ).toBe(1);
  });

  it("counts simple nights", () => {
    expect(nightsBetween(new Date(2026, 5, 10), new Date(2026, 5, 13))).toBe(3);
  });

  it("is never negative when to is before from", () => {
    expect(nightsBetween(new Date(2026, 5, 13), new Date(2026, 5, 10))).toBe(0);
    expect(nightsBetween(new Date(2026, 5, 11), new Date(2026, 5, 10))).toBe(0);
  });

  it("crosses a month boundary", () => {
    expect(nightsBetween(new Date(2026, 0, 30), new Date(2026, 1, 2))).toBe(3);
  });

  it("crosses a leap-year February", () => {
    expect(nightsBetween(new Date(2028, 1, 28), new Date(2028, 2, 1))).toBe(2);
  });

  it("crosses a year boundary", () => {
    expect(nightsBetween(new Date(2026, 11, 30), new Date(2027, 0, 2))).toBe(3);
  });

  it("is correct across the late-March DST change (local dates)", () => {
    expect(nightsBetween(new Date(2026, 2, 28), new Date(2026, 2, 31))).toBe(3);
  });

  it("is correct across the late-October DST change (local dates)", () => {
    expect(nightsBetween(new Date(2026, 9, 24), new Date(2026, 9, 27))).toBe(3);
  });
});

describe("buildBookingMailto", () => {
  const from = new Date(2026, 5, 10);
  const to = new Date(2026, 5, 13);

  it("returns a mailto to the stay address with subject then body", () => {
    const url = buildBookingMailto({ from, to, guests: 2 });
    expect(url).toMatch(/^mailto:stay@nakshatra\.retreat\?subject=[^&]*&body=[^&]*$/);
  });

  it("encodes with encodeURIComponent (no '+' for spaces, round-trips)", () => {
    const url = buildBookingMailto({ from, to, guests: 2 });
    const { rawSubject, rawBody, subject, body } = parse(url);
    expect(rawSubject).not.toContain("+");
    expect(rawBody).not.toContain("+");
    expect(rawSubject).not.toContain(" ");
    expect(rawBody).not.toContain(" ");
    expect(rawSubject).toContain("%20");
    expect(encodeURIComponent(subject)).toBe(rawSubject);
    expect(encodeURIComponent(body)).toBe(rawBody);
  });

  it("with both dates: subject has both formatted dates", () => {
    const { subject } = parse(buildBookingMailto({ from, to, guests: 2 }));
    expect(subject).toBe("Booking request — 10 Jun 2026 – 13 Jun 2026");
  });

  it("with both dates: body has Check-in, Check-out, Nights and Guests", () => {
    const { body } = parse(buildBookingMailto({ from, to, guests: 4 }));
    const lines = body.split("\n");
    expect(lines).toContain("Check-in: 10 Jun 2026");
    expect(lines).toContain("Check-out: 13 Jun 2026");
    expect(lines).toContain("Nights: 3");
    expect(lines).toContain("Guests: 4");
  });

  it("with both dates across a year boundary", () => {
    const { subject, body } = parse(
      buildBookingMailto({
        from: new Date(2026, 11, 30),
        to: new Date(2027, 0, 2),
        guests: 2,
      }),
    );
    expect(subject).toBe("Booking request — 30 Dec 2026 – 2 Jan 2027");
    expect(body).toContain("Nights: 3");
  });

  it("with same-day dates reports Nights: 0", () => {
    const { body } = parse(buildBookingMailto({ from, to: from, guests: 1 }));
    expect(body).toContain("Nights: 0");
  });

  it("with no dates: subject says flexible dates and there is no Nights line", () => {
    const { subject, body } = parse(buildBookingMailto({ guests: 2 }));
    expect(subject).toBe("Booking request — flexible dates");
    expect(body).not.toMatch(/Nights:/);
    expect(body).toContain("Guests: 2");
  });

  it("with explicit undefined dates behaves like no dates", () => {
    const { subject, body } = parse(
      buildBookingMailto({ from: undefined, to: undefined, guests: 3 }),
    );
    expect(subject).toBe("Booking request — flexible dates");
    expect(body).not.toMatch(/Nights:/);
  });

  it("with only from: no crash, no Nights line, check-in shown", () => {
    let url = "";
    expect(() => {
      url = buildBookingMailto({ from, guests: 2 });
    }).not.toThrow();
    const { subject, body } = parse(url);
    expect(subject).toBe("Booking request — flexible dates");
    expect(body).not.toMatch(/Nights:/);
    expect(body).toContain("Check-in: 10 Jun 2026");
  });

  it("with only to: no crash, no Nights line", () => {
    const { body } = parse(buildBookingMailto({ to, guests: 2 }));
    expect(body).not.toMatch(/Nights:/);
    expect(body).toContain("Check-out: 13 Jun 2026");
  });

  it.each([1, 12, 0, 99])("shows guests as given (%i)", (g) => {
    const { body } = parse(buildBookingMailto({ from, to, guests: g }));
    expect(body.split("\n")).toContain(`Guests: ${g}`);
  });

  it("special characters & ? # in values cannot break the query", () => {
    // Guests is typed as number; force a hostile string through to test encoding.
    const hostile = "2&cc=evil@x.com?x=1#frag" as unknown as number;
    const url = buildBookingMailto({ from, to, guests: hostile });
    expect(url).not.toContain("#");
    expect(url.split("&")).toHaveLength(2);
    expect(url.split("?")).toHaveLength(2);
    const { body } = parse(url);
    expect(body).toContain("Guests: 2&cc=evil@x.com?x=1#frag");
  });

  it("encodes the en/em dashes and newlines", () => {
    const { rawSubject, rawBody } = parse(buildBookingMailto({ from, to, guests: 2 }));
    expect(rawSubject).not.toMatch(/[—–]/);
    expect(rawBody).not.toContain("\n");
    expect(rawBody).toContain("%0A");
  });
});

const WA_PREFIX = "https://wa.me/919742722000?text=";

function parseWa(url: string) {
  expect(url.startsWith(WA_PREFIX)).toBe(true);
  const raw = url.slice(WA_PREFIX.length);
  return { raw, text: decodeURIComponent(raw), lines: decodeURIComponent(raw).split("\n") };
}

describe("buildBookingWhatsApp", () => {
  const from = new Date(2026, 5, 10);
  const to = new Date(2026, 5, 13);

  it("starts with the wa.me number and a text param", () => {
    const url = buildBookingWhatsApp({ from, to, guests: 2 });
    expect(url.startsWith(WA_PREFIX)).toBe(true);
    expect(url).toMatch(/^https:\/\/wa\.me\/919742722000\?text=[^&?#]+$/);
  });

  it("with both dates: check-in/out carry the timings, plus Nights and Guests", () => {
    const { lines } = parseWa(buildBookingWhatsApp({ from, to, guests: 4 }));
    expect(lines).toContain("Check-in: 10 Jun 2026 (from 2:00 PM)");
    expect(lines).toContain("Check-out: 13 Jun 2026 (by 11:00 AM)");
    expect(lines).toContain("Nights: 3");
    expect(lines).toContain("Guests: 4");
  });

  it("orders the lines check-in, check-out, nights, guests", () => {
    const { lines } = parseWa(buildBookingWhatsApp({ from, to, guests: 2 }));
    const idx = (p: string) => lines.findIndex((l) => l.startsWith(p));
    expect(idx("Check-in:")).toBeGreaterThanOrEqual(0);
    expect(idx("Check-in:")).toBeLessThan(idx("Check-out:"));
    expect(idx("Check-out:")).toBeLessThan(idx("Nights:"));
    expect(idx("Nights:")).toBeLessThan(idx("Guests:"));
  });

  it("with no dates: flexible wording, timings kept, no Nights line", () => {
    const { lines, text } = parseWa(buildBookingWhatsApp({ guests: 2 }));
    expect(lines).toContain("Check-in: flexible (from 2:00 PM)");
    expect(lines).toContain("Check-out: flexible (by 11:00 AM)");
    expect(text).not.toMatch(/Nights:/);
    expect(lines).toContain("Guests: 2");
  });

  it("with explicit undefined dates behaves like no dates", () => {
    const { text } = parseWa(
      buildBookingWhatsApp({ from: undefined, to: undefined, guests: 3 }),
    );
    expect(text).toContain("Check-in: flexible (from 2:00 PM)");
    expect(text).not.toMatch(/Nights:/);
    expect(text).toContain("Guests: 3");
  });

  it("with only from: no Nights line, check-in shown, check-out flexible", () => {
    const { lines, text } = parseWa(buildBookingWhatsApp({ from, guests: 2 }));
    expect(text).not.toMatch(/Nights:/);
    expect(lines).toContain("Check-in: 10 Jun 2026 (from 2:00 PM)");
    expect(lines).toContain("Check-out: flexible (by 11:00 AM)");
  });

  it("with only to: no Nights line, check-out shown, check-in flexible", () => {
    const { lines, text } = parseWa(buildBookingWhatsApp({ to, guests: 2 }));
    expect(text).not.toMatch(/Nights:/);
    expect(lines).toContain("Check-in: flexible (from 2:00 PM)");
    expect(lines).toContain("Check-out: 13 Jun 2026 (by 11:00 AM)");
  });

  it("with same-day dates reports Nights: 0", () => {
    const { lines } = parseWa(buildBookingWhatsApp({ from, to: from, guests: 1 }));
    expect(lines).toContain("Nights: 0");
  });

  it("across a year boundary counts calendar nights", () => {
    const { lines } = parseWa(
      buildBookingWhatsApp({
        from: new Date(2026, 11, 30),
        to: new Date(2027, 0, 2),
        guests: 2,
      }),
    );
    expect(lines).toContain("Check-in: 30 Dec 2026 (from 2:00 PM)");
    expect(lines).toContain("Check-out: 2 Jan 2027 (by 11:00 AM)");
    expect(lines).toContain("Nights: 3");
  });

  it.each([1, 12, 0, 99])("shows guests as given (%i)", (g) => {
    const { lines } = parseWa(buildBookingWhatsApp({ from, to, guests: g }));
    expect(lines).toContain(`Guests: ${g}`);
  });

  it("encodes with encodeURIComponent (no '+' or raw spaces, round-trips)", () => {
    const { raw, text } = parseWa(buildBookingWhatsApp({ from, to, guests: 2 }));
    expect(raw).not.toContain("+");
    expect(raw).not.toContain(" ");
    expect(raw).not.toContain("\n");
    expect(raw).toContain("%20");
    expect(raw).toContain("%0A");
    expect(encodeURIComponent(text)).toBe(raw);
  });

  it("special characters & ? # = + in values keep exactly one query param", () => {
    const hostile = "2&text=evil?x=1#frag+plus" as unknown as number;
    const url = buildBookingWhatsApp({ from, to, guests: hostile });
    expect(url).not.toContain("#");
    expect(url.split("?")).toHaveLength(2);
    expect(url.split("&")).toHaveLength(1);
    const query = url.split("?")[1];
    expect(query.split("=")[0]).toBe("text");
    expect(query.match(/=/g)).toHaveLength(1);
    const params = new URL(url).searchParams;
    expect([...params.keys()]).toEqual(["text"]);
    expect(params.get("text")).toContain("Guests: 2&text=evil?x=1#frag+plus");
  });
});
