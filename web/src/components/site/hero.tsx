import { asset } from "@/lib/asset";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/site/logo";
import { Reveal } from "@/components/site/reveal";

export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-kaala">
      <Image
        src={asset("/images/forest-leaves-dark.jpg")}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-kaala/50" />
      <div className="relative mx-auto flex w-full max-w-4xl flex-col items-center px-6 pb-16 pt-32 text-center">
        <Reveal className="flex flex-col items-center">
          <Logo variant="light" className="h-14 md:h-20" />
          <div className="mt-10 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-gold">
            <span className="h-px w-6 bg-gold" />
            Anekal · Bengaluru
            <span className="h-px w-6 bg-gold" />
          </div>
          <h1 className="mt-6 font-display text-4xl uppercase leading-tight tracking-[0.06em] text-white md:text-6xl">
            An ascent into togetherness
          </h1>
          <p className="mt-6 max-w-2xl font-serif text-lg italic text-white/80 md:text-xl">
            A 22,000 sq. ft. sanctuary above a deep forest valley, where celebration, ceremony, and
            stillness share one address.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Button asChild size="pill" className="group">
              <Link href="/#book">
                Plan your occasion
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </Button>
            <Button
              asChild
              size="pill"
              variant="outline"
              className="border-gold bg-transparent text-gold hover:bg-gold/10 hover:text-gold"
            >
              <Link href="#estate">Explore the estate</Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
