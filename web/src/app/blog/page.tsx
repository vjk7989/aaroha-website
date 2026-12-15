import type { Metadata } from "next";
import { Nav } from "@/components/site/nav";
import { Footer } from "@/components/site/footer";
import { FinalCta } from "@/components/site/final-cta";
import { BlogCard } from "@/components/site/blog-card";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { posts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Notes from the Aaroha estate: unhurried guides to baby showers, haldi and mehendi, team offsites, sound baths and family staycations near Bengaluru.",
  alternates: { canonical: "/blog/" },
};

export default function BlogIndex() {
  return (
    <>
      <Nav />
      <main>
        <PageHero
          title="Notes from the estate"
          description="Notes from Aaroha, an event estate in Anekal, Bengaluru: slow, practical guides for the occasions we host."
        />
        <section className="bg-white pb-20 md:pb-28">
          <div className="mx-auto grid max-w-[1240px] gap-x-8 gap-y-12 px-5 md:grid-cols-2 md:px-8 lg:grid-cols-3">
            {posts.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 0.08}>
                <BlogCard post={p} />
              </Reveal>
            ))}
          </div>
        </section>
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
