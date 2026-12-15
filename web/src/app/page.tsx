import { Nav } from "@/components/site/nav";
import { Hero } from "@/components/site/hero";
import { TheName } from "@/components/site/the-name";
import { Setting } from "@/components/site/setting";
import { Invitation } from "@/components/site/invitation";
import { EstateAmenities } from "@/components/site/estate-amenities";
import { Experiences } from "@/components/site/experiences";
import { WellnessElements } from "@/components/site/wellness-elements";
import { Culinary } from "@/components/site/culinary";
import { GalleryTeaser } from "@/components/site/gallery-teaser";
import { Testimonials } from "@/components/site/testimonials";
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
        <TheName />
        <Setting />
        <Invitation />
        <Experiences />
        <WellnessElements />
        <EstateAmenities />
        <Culinary />
        <GalleryTeaser />
        <Testimonials />
        <Faq />
        <Booking />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
