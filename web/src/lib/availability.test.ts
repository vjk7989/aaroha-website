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

describe("bookedMatchers", () => {
  it("returns one matcher per range", () => {
    expect(bookedMatchers()).toHaveLength(bookedRanges.length);
  });

  it("parses each range as LOCAL midnight dates matching the ISO parts", () => {
    bookedMatchers().forEach((m, i) => {
      const [fy, fm, fd] = bookedRanges[i].from.split("-").map(Number);
      const [ty, tm, td] = bookedRanges[i].to.split("-").map(Number);
      expect([m.from.getFullYear(), m.from.getMonth() + 1, m.from.getDate()]).toEqual([fy, fm, fd]);
      expect([m.to.getFullYear(), m.to.getMonth() + 1, m.to.getDate()]).toEqual([ty, tm, td]);
      expect(m.from.getHours()).toBe(0);
      expect(m.to.getHours()).toBe(0);
    });
  });

  it("with empty bookedRanges returns an empty list", () => {
    if (bookedRanges.length === 0) expect(bookedMatchers()).toEqual([]);
  });
});

describe("isBooked", () => {
  it("with empty bookedRanges nothing is booked", () => {
    if (bookedRanges.length !== 0) return;
    for (const d of [
      new Date(2026, 0, 1),
      new Date(2026, 5, 10, 23, 59),
      new Date(2027, 2, 10),
      new Date(2028, 1, 29),
      new Date(0),
    ]) {
      expect(isBooked(d)).toBe(false);
    }
  });

  it("each configured range is booked inclusive at both ends and free just outside", () => {
    for (const r of bookedRanges) {
      const [fy, fm, fd] = r.from.split("-").map(Number);
      const [ty, tm, td] = r.to.split("-").map(Number);
      expect(isBooked(new Date(fy, fm - 1, fd, 0, 0))).toBe(true);
      expect(isBooked(new Date(fy, fm - 1, fd, 23, 59))).toBe(true);
      expect(isBooked(new Date(ty, tm - 1, td, 0, 0))).toBe(true);
      expect(isBooked(new Date(ty, tm - 1, td, 23, 59))).toBe(true);
      const before = new Date(fy, fm - 1, fd - 1, 23, 59);
      const after = new Date(ty, tm - 1, td + 1, 0, 0);
      const coveredByOther = (d: Date) =>
        bookedRanges.some((o) => o !== r && (() => {
          const [a, b, c] = o.from.split("-").map(Number);
          const [x, y, z] = o.to.split("-").map(Number);
          const t = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
          return t >= new Date(a, b - 1, c).getTime() && t <= new Date(x, y - 1, z).getTime();
        })());
      if (!coveredByOther(before)) expect(isBooked(before)).toBe(false);
      if (!coveredByOther(after)) expect(isBooked(after)).toBe(false);
    }
  });

  // FINDING: no seam to inject ranges. bookedMatchers()/isBooked() read the
  // module-local `bookedRanges` binding, so vi.doMock("@/lib/availability")
  // with importOriginal cannot redirect them, and mutating the exported array
  // is the module-state hack the AC rules out. These need a pure seam such as
  // bookedMatchers(ranges = bookedRanges) / isBooked(date, ranges = bookedRanges).
  it.todo('a "2027-03-10" range includes local 10 Mar 2027 at 00:00 and 23:59 (needs seam)');
  it.todo("a 2027-03-12..2027-03-15 range is booked on 12 and 15, free on 11 and 16 (needs seam)");
});
