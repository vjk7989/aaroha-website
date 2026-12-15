import { asset } from "@/lib/asset";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Monogram } from "@/components/site/logo";
import { Reveal } from "@/components/site/reveal";
import { whatsappLink } from "@/lib/whatsapp";

export function FinalCta() {
  return (
    <section className="bg-cream pb-24 md:pb-32">
      <Reveal className="mx-4 md:mx-10">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[18px] bg-kaala">
          <Image
            src={asset("/images/estate-sunset.jpg")}
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-kaala/70" />
          <div className="relative flex flex-col items-center px-6 py-24 text-center md:py-32">
            <Monogram className="size-24" />
            <h2 className="mt-8 font-display text-3xl uppercase tracking-[0.04em] text-white md:text-5xl">
              Your occasion, held here
            </h2>
            <p className="mt-4 font-serif text-lg italic text-white/80">
              An 8-hour social, or a 24-hour stay.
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
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  Message us on WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
