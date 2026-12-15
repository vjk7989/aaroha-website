import type { Metadata } from "next";
import { Nav } from "@/components/site/nav";
import { Footer } from "@/components/site/footer";
import { FinalCta } from "@/components/site/final-cta";
import { BlogCard } from "@/components/site/blog-card";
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
        <section className="bg-olive pb-20 pt-40">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex items-center gap-3 font-sans text-[11px] font-medium uppercase tracking-[0.3em] text-gold">
              <span className="h-px w-6 bg-gold" />
              Journal
            </div>
            <h1 className="mt-5 font-display text-4xl uppercase tracking-[0.06em] text-white md:text-6xl">
              Notes from the estate
            </h1>
            <p className="mt-5 max-w-xl font-serif text-lg italic text-white/80">
              Slow, practical guides for the occasions we host.
            </p>
          </div>
        </section>
        <section className="bg-cream py-20">
          <div className="mx-auto grid max-w-7xl gap-6 px-6 md:grid-cols-2 lg:grid-cols-3">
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
