import { asset } from "@/lib/asset";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/site/section-header";
import { Reveal } from "@/components/site/reveal";

const rows = [
  { label: "8-hour social", meta: "Day & evening" },
  { label: "24-hour stay", meta: "Private estate" },
  { label: "Every occasion", meta: "Birthdays to weddings" },
];

export function TheName() {
  return (
    <section id="the-name" className="bg-white pb-20 md:pb-28">
      <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 md:px-8 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[20px]">
            <Image
              src={asset("/images/courtyard-tree.jpg")}
              alt="A courtyard tree at Aaroha"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 hover:scale-[1.04]"
            />
            <div className="absolute bottom-4 left-4 max-w-[240px] rounded-2xl bg-white p-4">
              <div lang="hi" className="font-serif text-2xl text-gold">आरोह</div>
              <p className="mt-1 text-xs text-olive/70">Devanagari — the ascending scale of a raga</p>
            </div>
          </div>
        </Reveal>
        <div>
          <SectionHeader eyebrow="The name" title="Aaroha, meaning ascent." />
          <Reveal delay={0.1}>
            <p className="mt-6 text-[15px] leading-relaxed text-olive/70 md:text-base">
              In Sanskrit, Aaroha is a rising. In Indian classical music, it is the ascending scale —
              the sequence of notes a raga climbs before it can fully arrive.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-olive/70 md:text-base">
              We borrowed the word as our founding structure. Every gathering here is composed the
              same way a raga is composed: an arrival, a rise through connection, and a release into
              stillness. It is why sound sits at the centre of our wellness offering, and why the
              tree — rooted below, ascending above — became our mark.
            </p>
            <ul className="mt-8 border-t border-line">
              {rows.map((r) => (
                <li
                  key={r.label}
                  className="flex justify-between gap-4 border-b border-line py-4 text-sm text-olive"
                >
                  <span>{r.label}</span>
                  <span className="text-olive/60">{r.meta}</span>
                </li>
              ))}
            </ul>
            <Button asChild size="pill" className="mt-8">
              <Link href="/#book">
                Plan your occasion
                <span className="size-1.5 rounded-full bg-gold" />
              </Link>
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
