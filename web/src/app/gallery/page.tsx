import { asset } from "@/lib/asset";
import type { Metadata } from "next";
import { Nav } from "@/components/site/nav";
import { GalleryGrid } from "@/components/site/gallery-grid";
import { FinalCta } from "@/components/site/final-cta";
import { Footer } from "@/components/site/footer";
import { gallery } from "@/lib/gallery";
import { whatsappLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Gallery: Photos of the Estate",
  description:
    "Photos of Aaroha in Anekal, Bengaluru: the hall, lawn, pool, terrace machan, bedrooms and the forest at golden hour.",
  alternates: { canonical: "/gallery/" },
  openGraph: { images: [asset("/images/estate-sunset.jpg")] },
};

export default function GalleryPage() {
  return (
    <>
      <Nav />
      <main>
        <section className="bg-cream pb-12 pt-36">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-gold">
              <span className="h-px w-6 bg-gold" />
              Gallery
            </div>
            <h1 className="mt-5 font-display text-4xl uppercase leading-tight tracking-[0.04em] text-olive md:text-6xl">
              Photos of the estate
            </h1>
            <p className="mt-4 max-w-xl font-serif text-lg italic text-olive/75">
              Lawn, hall, pool and terrace, held in golden-hour light above the forest.
            </p>
          </div>
        </section>
        <section className="bg-cream pb-24">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <GalleryGrid items={gallery} />
            <p className="mt-10 text-olive/70">
              Celebrated with us? Share your photos on{" "}
              <a
                href={whatsappLink("Hi Aaroha, I'd like to share my photos from our occasion.")}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold underline underline-offset-4"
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
