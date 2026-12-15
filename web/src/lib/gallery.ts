import { asset } from "@/lib/asset";

export type GalleryItem = {
  src: string;
  alt: string;
  caption?: string;
  span?: "lg" | "wide" | "tall" | "sm";
};

export const gallery: GalleryItem[] = [
  { src: asset("/images/estate-sunset.jpg"), alt: "The estate at sunset, facing the forest", caption: "The estate at sunset", span: "lg" },
  { src: asset("/images/hall-social.jpg"), alt: "A social in the hall, tables laid for guests", caption: "A social in the hall", span: "sm" },
  { src: asset("/images/pool.jpg"), alt: "The swimming pool beside the estate lawn", caption: "The pool", span: "sm" },
  { src: asset("/images/wedding-entrance.jpg"), alt: "The wedding entrance dressed in flowers", caption: "The wedding entrance", span: "tall" },
  { src: asset("/images/lawn-gathering.jpg"), alt: "Guests gathered on the lush lawn", caption: "Gathering on the lawn", span: "wide" },
  { src: asset("/images/courtyard-tree.jpg"), alt: "The courtyard tree at the heart of the estate", caption: "The courtyard tree", span: "sm" },
  { src: asset("/images/celebration-evening.jpg"), alt: "An evening celebration under lights", caption: "An evening celebration", span: "sm" },
  { src: asset("/images/terrace-machan.jpg"), alt: "The terrace machan set for sundowners", caption: "The terrace machan", span: "tall" },
  { src: asset("/images/hall.jpg"), alt: "The hall, ready for a gathering", caption: "The hall", span: "sm" },
  { src: asset("/images/estate-garden-path.jpg"), alt: "A garden path leading to the estate", caption: "The garden path", span: "sm" },
  { src: asset("/images/wedding-reception.jpg"), alt: "A wedding reception laid out at the estate", caption: "A wedding reception", span: "lg" },
  { src: asset("/images/bedroom-family.jpg"), alt: "A family bedroom with an attached bath", caption: "A family bedroom", span: "sm" },
  { src: asset("/images/corporate-lawn.jpg"), alt: "A corporate offsite gathered on the lawn", caption: "An offsite on the lawn", span: "wide" },
  { src: asset("/images/celebration-hall.jpg"), alt: "The hall, set for a celebration", caption: "The hall, set for a celebration", span: "sm" },
  { src: asset("/images/wellness-terrace.jpg"), alt: "A wellness session on the terrace", caption: "Wellness on the terrace", span: "sm" },
  { src: asset("/images/estate-evening.jpg"), alt: "The estate glowing in the evening", caption: "The estate in the evening", span: "wide" },
  { src: asset("/images/wellness-sound-healing.jpg"), alt: "A sound healing session", caption: "Sound healing", span: "sm" },
  { src: asset("/images/bedroom-loft.jpg"), alt: "A loft bedroom", caption: "The loft bedroom", span: "tall" },
  { src: asset("/images/corporate-hall.jpg"), alt: "A team session in the hall", caption: "A team session in the hall", span: "sm" },
  { src: asset("/images/wellness-hall.jpg"), alt: "The hall set up for a wellness programme", caption: "Wellness in the hall", span: "sm" },
  { src: asset("/images/forest-roots-sunset.jpg"), alt: "Forest roots lit by the setting sun", caption: "Roots at sunset", span: "lg" },
];
