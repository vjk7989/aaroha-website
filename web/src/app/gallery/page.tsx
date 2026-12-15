import { asset } from "@/lib/asset";
import type { Metadata } from "next";
import { PageHero } from "@/components/site/page-hero";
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
        <PageHero
          title="Photos of the estate"
          description="Photos of Aaroha, an event estate in Anekal, Bengaluru: lawn, hall, pool and terrace in golden-hour light above the forest."
          image="/images/estate-garden-path.jpg"
          imageAlt="The garden path at Aaroha in golden-hour light"
        />
        <section className="bg-white pb-20 md:pb-28">
          <div className="mx-auto max-w-[1240px] px-5 md:px-8">
            <GalleryGrid items={gallery} />
            <p className="mt-10 text-olive/70">
              Celebrated with us? Share your photos on{" "}
              <a
                href={whatsappLink("Hi Aaroha, I'd like to share my photos from our occasion.")}
                target="_blank"
                rel="noopener noreferrer"
                className="text-olive underline decoration-gold underline-offset-4 hover:text-gold-ink"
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
