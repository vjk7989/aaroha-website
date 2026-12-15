import { Nav } from "@/components/site/nav";
import { Hero } from "@/components/site/hero";
import { Numbers } from "@/components/site/numbers";
import { TheName } from "@/components/site/the-name";
import { Experiences } from "@/components/site/experiences";
import { Spaces } from "@/components/site/spaces";
import { WellnessElements } from "@/components/site/wellness-elements";
import { Culinary } from "@/components/site/culinary";
import { GalleryTeaser } from "@/components/site/gallery-teaser";
import { Testimonials } from "@/components/site/testimonials";
import { JournalTeaser } from "@/components/site/journal-teaser";
import { Faq } from "@/components/site/faq";
import { Booking } from "@/components/site/booking";
import { FinalCta } from "@/components/site/final-cta";
import { Footer } from "@/components/site/footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Numbers />
        <TheName />
        <Experiences />
        <Spaces />
        <WellnessElements />
        <Culinary />
        <GalleryTeaser />
        <Testimonials />
        <JournalTeaser />
        <Faq />
        <Booking />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
