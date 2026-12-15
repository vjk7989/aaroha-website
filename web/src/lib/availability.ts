// Add a booking as an inclusive ISO range, then push to redeploy:
//   { from: "2027-03-12", to: "2027-03-15" }
export const bookedRanges: { from: string; to: string }[] = [
  // { from: "2027-03-12", to: "2027-03-15" },
];

// Parse yyyy-mm-dd as a LOCAL date (new Date("yyyy-mm-dd") would be UTC).
function parseLocal(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function bookedMatchers(): { from: Date; to: Date }[] {
  return bookedRanges.map((r) => ({
    from: parseLocal(r.from),
    to: parseLocal(r.to),
  }));
}

export function isBooked(date: Date): boolean {
  const t = new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
  return bookedMatchers().some(
    (r) => t >= r.from.getTime() && t <= r.to.getTime(),
  );
}
