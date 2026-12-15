export type Testimonial =
  | { kind: "text"; quote: string; name: string; place?: string }
  | { kind: "google"; quote: string; name: string; rating: 1 | 2 | 3 | 4 | 5; url: string }
  | { kind: "instagram"; url: string; caption: string; handle: string; thumb?: string };

// Only real guest words belong here. Replace the placeholders as real entries arrive.
export const testimonials: Testimonial[] = [
  {
    kind: "text",
    quote: "Woke to hill mist, spent the night under the telescope. We didn't want to leave.",
    name: "[Guest name]",
    place: "[City]",
  },
  {
    kind: "text",
    quote: "The food alone is worth the drive — every meal felt like it was doing me good.",
    name: "[Guest name]",
    place: "[City]",
  },
  {
    kind: "text",
    quote: "Booked a room, ended up taking the whole villa for the family. Pure calm.",
    name: "[Guest name]",
    place: "[City]",
  },
  // Example Google review (use only a real review and its real link):
  // { kind: "google", quote: "…", name: "…", rating: 5, url: "https://g.page/r/…" },
  // Example Instagram reel (thumb is optional, a path under public/ or a full URL):
  // { kind: "instagram", url: "https://www.instagram.com/reel/…", caption: "…", handle: "@…" },
];
