import { asset } from "@/lib/asset";

export type GalleryItem = {
  src: string;
  alt: string;
  caption?: string;
  span?: "lg" | "wide" | "tall" | "sm";
};

// Add guest photos to public/images/gallery/ and list them here.
export const gallery: GalleryItem[] = [
  { src: asset("/images/hero-villa.jpg"), alt: "The Nakshatra villa glowing at dusk beneath the Nandi Hills sky", caption: "The villa at dusk", span: "lg" },
  { src: asset("/images/space-living.jpg"), alt: "Open living and dining area with exposed brick and reclaimed timber", caption: "Open living & dining", span: "sm" },
  { src: asset("/images/space-suite.jpg"), alt: "Master suite with a private terrace", caption: "Master suite", span: "tall" },
  { src: asset("/images/space-conservatory.jpg"), alt: "Glass conservatory on the rooftop", caption: "Glass conservatory", span: "sm" },
  { src: asset("/images/space-atrium.jpg"), alt: "Central atrium with jali screens and garden", caption: "Central atrium", span: "wide" },
  { src: asset("/images/ayurvedic-thali.jpg"), alt: "Ayurvedic thali served at the wellness kitchen", caption: "Ayurvedic thali", span: "sm" },
  { src: asset("/images/smoothie-bowl.jpg"), alt: "Smoothie bowl for a morning elixir", caption: "Smoothie bowl", span: "sm" },
  { src: asset("/images/garden-salad.jpg"), alt: "Fresh garden salad", caption: "Garden salad", span: "wide" },
  { src: asset("/images/herbal-tea.jpg"), alt: "Herbal tea served in the afternoon", caption: "Herbal tea", span: "sm" },
  { src: asset("/images/dosa.jpg"), alt: "Dosa served with chutney", caption: "Dosa & chutney", span: "sm" },
  { src: asset("/images/idli.jpg"), alt: "Idli served with sambar", caption: "Idli & sambar", span: "sm" },
  { src: asset("/images/rice-bowls.jpg"), alt: "Bowls of rice", caption: "Rice bowls", span: "sm" },
  { src: asset("/images/filter-coffee.jpg"), alt: "Filter coffee with vada", caption: "Filter coffee & vada", span: "sm" },
];
