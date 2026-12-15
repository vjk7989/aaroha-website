import Image from "next/image";
import { Reveal } from "@/components/site/reveal";
import { asset } from "@/lib/asset";

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt = "",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  image?: string;
  imageAlt?: string;
}) {
  return (
    <section className="bg-white pb-12 pt-32">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <Reveal>
          <div className="flex items-center gap-2.5 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-olive/70">
            <span className="size-1.5 rounded-full bg-gold" />
            {eyebrow}
          </div>
          <h1 className="mt-5 max-w-3xl font-display text-5xl font-normal leading-[1.05] tracking-[-0.01em] text-olive md:text-[64px]">
            {title}
          </h1>
          {description && (
            <p className="mt-5 max-w-xl text-base leading-relaxed text-olive/70">{description}</p>
          )}
        </Reveal>
        {image && (
          <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-[24px] md:aspect-[21/9]">
            <Image
              src={asset(image)}
              alt={imageAlt}
              fill
              priority
              sizes="(min-width: 1240px) 1176px, 100vw"
              className="object-cover"
            />
          </div>
        )}
      </div>
    </section>
  );
}
