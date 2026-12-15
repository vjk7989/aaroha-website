export type Testimonial =
  | { kind: "text"; quote: string; name: string; place?: string }
  | { kind: "google"; quote: string; name: string; rating: 1 | 2 | 3 | 4 | 5; url: string }
  | { kind: "instagram"; url: string; caption: string; handle: string; thumb?: string };

// Only real guest words belong here (ADR-11). While empty, the section shows a quiet placeholder.
// Example text entry:
// { kind: "text", quote: "…", name: "…", place: "…" },
// Example Google review (use only a real review and its real link):
// { kind: "google", quote: "…", name: "…", rating: 5, url: "https://g.page/r/…" },
// Example Instagram reel (thumb is optional, a path under public/ or a full URL):
// { kind: "instagram", url: "https://www.instagram.com/reel/…", caption: "…", handle: "@…" },
export const testimonials: Testimonial[] = [];
