import { Nav } from "@/components/site/nav";
import { Hero } from "@/components/site/hero";
import { Pillars } from "@/components/site/pillars";
import { Stats } from "@/components/site/stats";
import { About } from "@/components/site/about";
import { Spaces } from "@/components/site/spaces";
import { Experiences } from "@/components/site/experiences";
import { Kitchen } from "@/components/site/kitchen";
import { GalleryTeaser } from "@/components/site/gallery-teaser";
import { Essence } from "@/components/site/essence";
import { Location } from "@/components/site/location";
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
        <Pillars />
        <Stats />
        <About />
        <Spaces />
        <Experiences />
        <Kitchen />
        <GalleryTeaser />
        <Essence />
        <Location />
        <Testimonials />
        <Faq />
        <Booking />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
