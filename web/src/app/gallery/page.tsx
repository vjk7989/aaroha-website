import { asset } from "@/lib/asset";
import type { Metadata } from "next";
import { Nav } from "@/components/site/nav";
import { GalleryGrid } from "@/components/site/gallery-grid";
import { FinalCta } from "@/components/site/final-cta";
import { Footer } from "@/components/site/footer";
import { gallery } from "@/lib/gallery";
import { whatsappLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Gallery: Photos of the Retreat",
  description:
    "Browse photos of the Nakshatra villa, its rooms, rooftop conservatory, jali atrium and healing kitchen in Muddenahalli, near Nandi Hills.",
  alternates: { canonical: "/gallery/" },
  openGraph: { images: [asset("/images/hero-villa.jpg")] },
};

export default function GalleryPage() {
  return (
    <>
      <Nav />
      <main>
        <section className="bg-paper pb-12 pt-36">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-clay">
              <span className="h-px w-6 bg-gold" />
              Gallery
            </div>
            <h1 className="mt-5 font-display text-5xl leading-[1.05] tracking-tight text-ink md:text-7xl">
              Photos of the retreat
            </h1>
            <p className="mt-4 max-w-xl font-serif text-xl italic text-ink-soft md:text-2xl">
              Brick, timber, open sky and the food that fills the days.
            </p>
          </div>
        </section>
        <section className="bg-paper pb-24">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <GalleryGrid items={gallery} />
            <p className="mt-10 text-ink-soft">
              Stayed with us? Share your photos on{" "}
              <a
                href={whatsappLink("Hi Nakshatra, I'd like to share my photos from our stay.")}
                target="_blank"
                rel="noopener noreferrer"
                className="text-clay underline underline-offset-4"
              >
                WhatsApp
              </a>{" "}
              and we may feature them here.
            </p>
          </div>
        </section>
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
