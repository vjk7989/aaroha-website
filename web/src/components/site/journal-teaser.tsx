import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BlogCard } from "@/components/site/blog-card";
import { Reveal } from "@/components/site/reveal";
import { SectionHeader } from "@/components/site/section-header";
import { posts } from "@/lib/blog";

export function JournalTeaser() {
  const latest = [...posts]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeader eyebrow="Journal" title="Notes from the estate" />
          <Reveal delay={0.08}>
            <Button
              asChild
              size="pill"
              variant="outline"
              className="border-line bg-white text-olive hover:bg-cream hover:text-olive"
            >
              <Link href="/blog/">
                Read the journal
                <ArrowUpRight className="size-4" />
              </Link>
            </Button>
          </Reveal>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {latest.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}>
              <BlogCard post={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
