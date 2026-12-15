import { asset } from "@/lib/asset";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MarkFull } from "@/components/site/logo";
import { Reveal } from "@/components/site/reveal";

export function FinalCta() {
  return (
    <section className="bg-paper pb-24 md:pb-32">
      <Reveal className="mx-4 md:mx-10">
        <div className="relative overflow-hidden rounded-[28px]">
          <Image
            src={asset("/images/hero-villa.jpg")}
            alt="Nakshatra villa among the hills at dusk"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-ink/70" />
          <div className="relative flex flex-col items-center px-6 py-24 text-center md:py-32">
            <MarkFull className="size-24 text-gold" />
            <h2 className="mt-8 font-display text-4xl tracking-tight text-cream md:text-6xl">
              Your stay is waiting
            </h2>
            <p className="mt-4 font-serif text-xl italic text-cream/80 md:text-2xl">
              A hill, a home, and a sky full of stars.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Button asChild className="h-11 rounded-full bg-clay px-6 text-sm text-cream hover:bg-clay/90">
                <Link href="/#book">
                  Check availability <ArrowUpRight />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-11 rounded-full border-cream/60 bg-transparent px-6 text-sm text-cream hover:bg-cream/10 hover:text-cream"
              >
                <Link href="/contact">
                  Contact us <ArrowUpRight />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
