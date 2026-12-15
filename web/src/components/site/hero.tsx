import { asset } from "@/lib/asset";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/reveal";

const cards = [
  { n: "01", title: "Celebrations", meta: "8 or 24 hours" },
  { n: "02", title: "Weddings", meta: "Estate takeover" },
  { n: "03", title: "Offsites & wellness", meta: "Up to 50 guests" },
];

export function Hero() {
  return (
    <section className="mx-2 mt-[72px] md:mx-3">
      <div className="relative h-[calc(100svh-84px)] min-h-[620px] overflow-hidden rounded-[24px] bg-kaala">
        <Image
          src={asset("/images/estate-sunset.jpg")}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-kaala/60 via-kaala/10 to-kaala/20 md:bg-gradient-to-tr" />
        <div className="absolute inset-x-0 top-0 h-[55%] bg-gradient-to-b from-kaala/55 via-kaala/10 to-transparent" />
        <div className="relative flex h-full flex-col justify-between p-6 md:p-12">
          <Reveal>
            <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-white">
              <span className="size-1.5 rounded-full bg-gold" />
              Anekal · Bengaluru
            </div>
            <h1 className="mt-5 max-w-[14ch] break-words font-display text-[38px] font-normal leading-[1.05] tracking-[-0.01em] text-white sm:text-5xl md:text-[76px]">
              An ascent into togetherness
            </h1>
          </Reveal>
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end md:pr-28 lg:pr-32">
            <Reveal delay={0.1}>
              <p className="max-w-md text-[15px] leading-relaxed text-white/85">
                A 22,000 sq. ft. sanctuary above a deep forest valley, where celebration, ceremony, and
                stillness share one address.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild size="pill" variant="light">
                  <Link href="/#book">
                    Plan your occasion
                    <span className="size-1.5 rounded-full bg-gold" />
                  </Link>
                </Button>
                <Button asChild size="pill" variant="glass">
                  <Link href="#estate">Explore the estate</Link>
                </Button>
              </div>
            </Reveal>
            <ul className="hidden gap-3 md:flex">
              {cards.map((c) => (
                <li
                  key={c.n}
                  className="w-40 rounded-2xl border border-white/20 bg-white/10 p-4 text-white backdrop-blur"
                >
                  <div className="text-[11px] text-white/70">{c.n}</div>
                  <div className="mt-6 text-sm font-medium">{c.title}</div>
                  <div className="text-xs text-white/70">{c.meta}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
