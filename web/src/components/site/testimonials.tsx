import Image from "next/image";
import { Play, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/site/section-header";
import { testimonials, type Testimonial } from "@/lib/testimonials";
import { cn } from "@/lib/utils";
import { whatsappLink } from "@/lib/whatsapp";

const cardBase = "w-[320px] shrink-0 md:w-[380px]";

function GoogleG() {
  return (
    <svg viewBox="0 0 48 48" className="size-4" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z" />
      <path fill="#FBBC05" d="M10.5 28.7c-.5-1.5-.8-3.1-.8-4.7s.3-3.2.8-4.7l-7.9-6.1C.9 16.4 0 20.1 0 24s.9 7.6 2.6 10.8l7.9-6.1z" />
      <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.100 1.400-4.8 2.3-8.4 2.300-6.300 0-11.600-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.600 48 24 48z" />
    </svg>
  );
}

function InstagramGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function Card({ item, hidden }: { item: Testimonial; hidden: boolean }) {
  const linkProps = { target: "_blank", rel: "noopener noreferrer", tabIndex: hidden ? -1 : undefined } as const;

  if (item.kind === "text") {
    return (
      <figure className={cn(cardBase, "rounded-[20px] border border-line bg-white p-8")}>
        <div className="text-xl text-gold" aria-hidden="true">✦</div>
        <blockquote className="mt-4 font-serif text-2xl italic leading-snug text-olive">“{item.quote}”</blockquote>
        <figcaption className="mt-6 text-xs font-medium uppercase tracking-[0.2em] text-olive/70">
          {item.name}
          {item.place ? ` · ${item.place}` : ""}
        </figcaption>
      </figure>
    );
  }

  if (item.kind === "google") {
    return (
      <a
        href={item.url}
        {...linkProps}
        className={cn(cardBase, "block rounded-[20px] border border-line bg-white p-8 transition-colors hover:border-gold")}
      >
        <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.15em] text-olive/70">
          <GoogleG />
          Google review
        </div>
        <div className="mt-4 flex gap-0.5 text-gold" role="img" aria-label={`${item.rating} out of 5 stars`}>
          {Array.from({ length: 5 }, (_, i) => (
            <Star key={i} className={cn("size-4", i < item.rating ? "fill-current" : "opacity-30")} />
          ))}
        </div>
        <p className="mt-4 font-serif text-xl italic leading-snug text-olive">“{item.quote}”</p>
        <p className="mt-6 text-xs font-medium uppercase tracking-[0.2em] text-olive/70">{item.name}</p>
      </a>
    );
  }

  return (
    <a
      href={item.url}
      {...linkProps}
      className={cn(cardBase, "group relative block aspect-[9/16] overflow-hidden rounded-[20px] bg-kaala text-white")}
    >
      {item.thumb ? (
        <Image src={item.thumb} alt="" fill sizes="380px" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-terracotta via-terracotta/70 to-kaala" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-kaala/85 via-transparent to-kaala/20" />
      <InstagramGlyph className="absolute left-5 top-5 size-7" />
      <span className="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 backdrop-blur">
        <Play className="size-6 fill-current" />
      </span>
      <div className="absolute inset-x-0 bottom-0 p-6">
        <p className="font-serif text-lg italic leading-snug">{item.caption}</p>
        <p className="mt-2 text-xs font-medium uppercase tracking-[0.2em] text-gold">{item.handle}</p>
      </div>
    </a>
  );
}

function Half({ copy }: { copy: boolean }) {
  // Fill short lists so one half is wider than a typical viewport (visual copies are aria-hidden).
  const fills = Math.max(0, Math.ceil(4 / testimonials.length) - 1);
  return (
    <div aria-hidden={copy || undefined} className={cn("flex shrink-0 gap-6 pr-6", copy && "marquee-copy")}>
      {testimonials.map((t, i) => (
        <Card key={i} item={t} hidden={copy} />
      ))}
      {Array.from({ length: fills }, (_, f) => (
        <div key={f} aria-hidden="true" className="marquee-copy flex gap-6">
          {testimonials.map((t, i) => (
            <Card key={i} item={t} hidden />
          ))}
        </div>
      ))}
    </div>
  );
}

export function Testimonials() {
  if (testimonials.length === 0) {
    return (
      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <SectionHeader eyebrow="Guest words" title="Rested, celebrated, returning" align="center" />
          <div className="mx-auto mt-12 max-w-xl rounded-[20px] border border-line bg-white p-8 text-center md:p-10">
            <p className="font-serif text-lg italic text-olive/75">
              Our first guests are on their way. Their words will live here.
            </p>
            <Button asChild size="pill" className="mt-6">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                Be among the first
              </a>
            </Button>
          </div>
        </div>
      </section>
    );
  }
  return (
    <section className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <SectionHeader eyebrow="Guest words" title="Rested, celebrated, returning" align="center" />
      </div>
      <div className="marquee mt-12">
        <div className="marquee-track">
          <Half copy={false} />
          <Half copy />
        </div>
      </div>
    </section>
  );
}
