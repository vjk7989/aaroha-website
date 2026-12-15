import { asset } from "@/lib/asset";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/reveal";

export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink">
      <Image
        src={asset("/images/hero-villa.jpg")}
        alt="Nakshatra villa glowing at dusk beneath the Nandi Hills sky"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/40 to-ink/30" />
      <div className="relative mx-auto w-full max-w-7xl px-6 pb-16 pt-40 md:pb-24">
        <Reveal>
          <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-gold">
            <span className="h-px w-6 bg-gold" />
            Muddenahalli · Nandi Hills
          </div>
          <h1 className="mt-6 max-w-[16ch] font-display text-5xl leading-[1.02] tracking-tight text-cream md:text-8xl">
            A wellness retreat under a hill of stars
          </h1>
          <p className="mt-6 font-serif text-xl italic text-cream/80 md:text-2xl">Mind · Body · Soul</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild className="group h-11 rounded-full bg-clay px-6 text-sm text-cream hover:bg-clay/90">
              <Link href="/#book">
                Check availability
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="group h-11 rounded-full border-cream/40 bg-transparent px-6 text-sm text-cream hover:bg-cream/10 hover:text-cream"
            >
              <Link href="#retreat">
                Explore the retreat
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
