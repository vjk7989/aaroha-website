import { describe, expect, it } from "vitest";
import { bookedMatchers, bookedRanges, isBooked } from "@/lib/availability";

const ISO = /^\d{4}-\d{2}-\d{2}$/;

describe("bookedRanges", () => {
  it("is an array of {from,to} ISO yyyy-mm-dd strings with from <= to", () => {
    expect(Array.isArray(bookedRanges)).toBe(true);
    for (const r of bookedRanges) {
      expect(Object.keys(r).sort()).toEqual(["from", "to"]);
      expect(r.from).toMatch(ISO);
      expect(r.to).toMatch(ISO);
      expect(r.from <= r.to).toBe(true);
    }
  });
});

describe("bookedMatchers(ranges)", () => {
  it("returns [] for an empty ranges list", () => {
    expect(bookedMatchers([])).toEqual([]);
  });

  it("returns one matcher per range", () => {
    const ranges = [
      { from: "2027-03-12", to: "2027-03-15" },
      { from: "2027-12-31", to: "2028-01-01" },
    ];
    expect(bookedMatchers(ranges)).toHaveLength(2);
  });

  it("parses yyyy-mm-dd as LOCAL midnight, not UTC", () => {
    const [m] = bookedMatchers([{ from: "2027-03-10", to: "2027-03-15" }]);
    expect([m.from.getFullYear(), m.from.getMonth(), m.from.getDate()]).toEqual([2027, 2, 10]);
    expect([m.to.getFullYear(), m.to.getMonth(), m.to.getDate()]).toEqual([2027, 2, 15]);
    expect(m.from.getHours()).toBe(0);
    expect(m.from.getMinutes()).toBe(0);
    expect(m.from.getTime()).toBe(new Date(2027, 2, 10).getTime());
    expect(m.to.getTime()).toBe(new Date(2027, 2, 15).getTime());
  });

  it("default (no argument) uses bookedRanges", () => {
    expect(bookedMatchers()).toEqual(bookedMatchers(bookedRanges));
  });
});

describe("isBooked(date, ranges)", () => {
  const ranges = [{ from: "2027-03-12", to: "2027-03-15" }];

  it("is inclusive at both ends", () => {
    expect(isBooked(new Date(2027, 2, 12), ranges)).toBe(true);
    expect(isBooked(new Date(2027, 2, 15), ranges)).toBe(true);
    expect(isBooked(new Date(2027, 2, 13), ranges)).toBe(true);
  });

  it("is false the day before and the day after", () => {
    expect(isBooked(new Date(2027, 2, 11), ranges)).toBe(false);
    expect(isBooked(new Date(2027, 2, 16), ranges)).toBe(false);
  });

  it("ignores the time of day (00:00 and 23:59 of a single-day range)", () => {
    const one = [{ from: "2027-03-10", to: "2027-03-10" }];
    expect(isBooked(new Date(2027, 2, 10, 0, 0), one)).toBe(true);
    expect(isBooked(new Date(2027, 2, 10, 23, 59, 59), one)).toBe(true);
    expect(isBooked(new Date(2027, 2, 9, 23, 59, 59), one)).toBe(false);
    expect(isBooked(new Date(2027, 2, 11, 0, 0), one)).toBe(false);
  });

  it("the end-day at 23:59 is still booked", () => {
    expect(isBooked(new Date(2027, 2, 15, 23, 59), ranges)).toBe(true);
  });

  it("handles a range spanning a year end", () => {
    const ny = [{ from: "2027-12-30", to: "2028-01-02" }];
    expect(isBooked(new Date(2027, 11, 29), ny)).toBe(false);
    expect(isBooked(new Date(2027, 11, 31), ny)).toBe(true);
    expect(isBooked(new Date(2028, 0, 1), ny)).toBe(true);
    expect(isBooked(new Date(2028, 0, 3), ny)).toBe(false);
  });

  it("matches any of several ranges", () => {
    const many = [
      { from: "2027-03-01", to: "2027-03-01" },
      { from: "2027-04-10", to: "2027-04-11" },
    ];
    expect(isBooked(new Date(2027, 2, 1), many)).toBe(true);
    expect(isBooked(new Date(2027, 3, 11), many)).toBe(true);
    expect(isBooked(new Date(2027, 2, 2), many)).toBe(false);
  });

  it("an empty ranges list books nothing", () => {
    expect(isBooked(new Date(2027, 2, 12), [])).toBe(false);
  });

  it("the default (empty bookedRanges) books nothing", () => {
    if (bookedRanges.length === 0) {
      expect(isBooked(new Date())).toBe(false);
      expect(isBooked(new Date(2027, 2, 12))).toBe(false);
    }
    expect(isBooked(new Date(2027, 2, 12))).toBe(
      isBooked(new Date(2027, 2, 12), bookedRanges),
    );
  });
});
