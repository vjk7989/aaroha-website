import { asset } from "@/lib/asset";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/reveal";
import { whatsappLink } from "@/lib/whatsapp";

export function FinalCta() {
  return (
    <section className="bg-white pb-20 md:pb-28">
      <Reveal className="mx-2 md:mx-3">
        <div className="relative mx-auto overflow-hidden rounded-[24px] bg-kaala">
          <Image
            src={asset("/images/estate-evening.jpg")}
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-kaala/60" />
          <div className="relative flex flex-col items-center px-6 py-24 text-center md:py-32">
            <h2 className="max-w-[18ch] font-display text-4xl font-normal leading-[1.05] tracking-[-0.01em] text-white md:text-[56px]">
              Your occasion, held here.
            </h2>
            <p className="mt-4 max-w-md text-[15px] text-white/85">
              An 8-hour social, or a 24-hour stay.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button asChild size="pill" variant="light">
                <Link href="/#book">
                  Plan your occasion
                  <span className="size-1.5 rounded-full bg-gold" />
                </Link>
              </Button>
              <Button asChild size="pill" variant="glass">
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
