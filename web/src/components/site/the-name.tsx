import { asset } from "@/lib/asset";
import Image from "next/image";
import { SectionHeader } from "@/components/site/section-header";
import { Reveal } from "@/components/site/reveal";

export function TheName() {
  return (
    <section id="the-name" className="bg-cream py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 md:px-10 lg:grid-cols-2">
        <div>
          <SectionHeader eyebrow="The name" title="Aaroha, meaning ascent." />
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-xl font-serif text-lg italic leading-relaxed text-olive/80">
              In Sanskrit, Aaroha is a rising. In Indian classical music, it is the ascending scale —
              the sequence of notes a raga climbs before it can fully arrive.
            </p>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-olive/75">
              We borrowed the word as our founding structure. Every gathering here is composed the
              same way a raga is composed: an arrival, a rise through connection, and a release into
              stillness. It is why sound sits at the centre of our wellness offering, and why the
              tree — rooted below, ascending above — became our mark.
            </p>
            <div className="mt-10">
              <div lang="hi" className="text-3xl text-gold">आरोह</div>
              <div className="mt-1 text-[11px] uppercase tracking-[0.3em] text-olive/60">
                Devanagari — ascending scale
              </div>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          <figure className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[18px] border border-gold p-2">
              <div className="relative h-full w-full overflow-hidden rounded-[12px]">
                <Image
                  src={asset("/images/courtyard-tree.jpg")}
                  alt="A courtyard tree at Aaroha"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
            <blockquote className="mt-6 font-serif text-2xl italic leading-snug text-gold md:text-3xl">
              “An estate that rises with every occasion it holds.”
            </blockquote>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
