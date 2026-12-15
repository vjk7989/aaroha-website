import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GalleryGrid } from "@/components/site/gallery-grid";
import { Reveal } from "@/components/site/reveal";
import { SectionHeader } from "@/components/site/section-header";
import { gallery } from "@/lib/gallery";

export function GalleryTeaser() {
  return (
    <section className="bg-paper py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeader eyebrow="Gallery" title="Moments at Nakshatra" />
          <Reveal delay={0.08}>
            <Button asChild className="group h-11 rounded-full bg-clay px-6 text-sm text-cream hover:bg-clay/90">
              <Link href="/gallery/">
                View the full gallery
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </Button>
          </Reveal>
        </div>
        <div className="mt-14">
          <GalleryGrid items={gallery} limit={6} />
        </div>
      </div>
    </section>
  );
}
