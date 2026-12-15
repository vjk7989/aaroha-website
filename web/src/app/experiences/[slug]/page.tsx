import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Nav } from "@/components/site/nav";
import { Footer } from "@/components/site/footer";
import { FinalCta } from "@/components/site/final-cta";
import { Reveal } from "@/components/site/reveal";
import { ServicesDirectory } from "@/components/site/services-directory";
import { WellnessElements } from "@/components/site/wellness-elements";
import { Button } from "@/components/ui/button";
import { asset } from "@/lib/asset";
import { experiences, getExperience, wellnessProgrammes } from "@/lib/experiences";
import { absoluteUrl } from "@/lib/seo";
import { whatsappLink } from "@/lib/whatsapp";

export const dynamicParams = false;

export function generateStaticParams() {
  return experiences.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const e = getExperience(slug);
  if (!e) return {};
  return {
    title: e.seoTitle,
    description: e.description,
    keywords: e.keywords,
    alternates: { canonical: `/experiences/${e.slug}/` },
    openGraph: {
      title: e.seoTitle,
      description: e.description,
      url: absoluteUrl(`/experiences/${e.slug}/`),
      images: [{ url: absoluteUrl(e.hero) }],
    },
  };
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 space-y-3">
      {items.map((it) => (
        <li key={it} className="flex gap-3 font-sans text-base leading-relaxed text-olive/85">
          <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-gold" />
          {it}
        </li>
      ))}
    </ul>
  );
}

export default async function ExperiencePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const e = getExperience(slug);
  if (!e) notFound();
  const others = experiences.filter((x) => x.slug !== e.slug);
  const photos = e.photos.slice(0, 2);

  return (
    <>
      <Nav />
      <main>
        <section className="relative flex min-h-[70vh] items-end overflow-hidden bg-olive">
          <Image
            src={asset(e.hero)}
            alt={`${e.title} at Aaroha estate`}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
          <div className="relative mx-auto w-full max-w-7xl px-6 pb-16 pt-40">
            <div className="flex items-center gap-3 font-sans text-[11px] font-medium uppercase tracking-[0.3em] text-gold">
              <span className="h-px w-6 bg-gold" />
              Experience {e.number}
            </div>
            <h1 className="mt-5 max-w-[18ch] font-display text-4xl uppercase leading-tight tracking-[0.06em] text-white md:text-6xl">
              {e.title}
            </h1>
            <span className="mt-6 inline-block rounded-full border border-gold px-4 py-1.5 font-sans text-[12px] uppercase tracking-[0.2em] text-gold">
              {e.format}
            </span>
          </div>
        </section>

        <section className="bg-cream py-20 md:py-24">
          <div className="mx-auto max-w-4xl px-6">
            <Reveal>
              <p className="font-serif text-xl italic leading-relaxed text-olive md:text-2xl">
                {e.story}
              </p>
              <ul className="mt-8 flex flex-wrap gap-3">
                {e.chips.map((c) => (
                  <li
                    key={c}
                    className="rounded-full border border-gold/60 px-4 py-1.5 font-sans text-[12px] uppercase tracking-[0.15em] text-olive"
                  >
                    {c}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <div className="mx-auto mt-16 grid max-w-5xl gap-6 px-6 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-[18px] border border-line bg-white p-8">
                <h2 className="font-display text-xl uppercase tracking-[0.1em] text-olive">
                  The experience
                </h2>
                <Bullets items={e.experience} />
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="h-full rounded-[18px] border border-line bg-white p-8">
                <h2 className="font-display text-xl uppercase tracking-[0.1em] text-olive">
                  Added value
                </h2>
                <Bullets items={e.addedValue} />
              </div>
            </Reveal>
          </div>
        </section>

        {e.timeline && (
          <section className="bg-olive py-20">
            <div className="mx-auto grid max-w-5xl gap-6 px-6 md:grid-cols-3">
              {e.timeline.map((t, i) => (
                <Reveal key={t.time} delay={i * 0.08}>
                  <div className="h-full border-t border-gold pt-5">
                    <span className="font-sans text-[11px] uppercase tracking-[0.3em] text-gold">
                      {t.time}
                    </span>
                    <h3 className="mt-3 font-display text-xl uppercase tracking-[0.06em] text-white">
                      {t.title}
                    </h3>
                    <p className="mt-2 font-serif italic text-white/75">{t.note}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        <section className="bg-cream py-20">
          <div className="mx-auto grid max-w-6xl gap-6 px-6 md:grid-cols-2">
            {photos.map((p, i) => (
              <Reveal key={p} delay={i * 0.08}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] ring-1 ring-inset ring-gold/60">
                  <Image
                    src={asset(p)}
                    alt={`${e.title} at Aaroha estate, view ${i + 1}`}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {(e.slug === "celebrations" || e.slug === "weddings") && <ServicesDirectory />}

        {e.slug === "wellness" && (
          <>
            <WellnessElements />
            <section className="bg-cream py-20 md:py-24">
              <div className="mx-auto max-w-6xl px-6">
                <h2 className="font-display text-3xl uppercase tracking-[0.06em] text-olive">
                  Wellness programmes.
                </h2>
                <div className="mt-10 grid gap-6 md:grid-cols-3">
                  {(
                    [
                      ["Practitioners", wellnessProgrammes.practitioners],
                      ["Formats", wellnessProgrammes.formats],
                      ["Best paired with", wellnessProgrammes.pairedWith],
                    ] as const
                  ).map(([h, items]) => (
                    <div key={h} className="rounded-[18px] border border-line bg-white p-7">
                      <h3 className="font-display text-lg uppercase tracking-[0.1em] text-olive">
                        {h}
                      </h3>
                      <Bullets items={[...items]} />
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        {e.slug === "corporate" && (
          <section className="bg-forest py-14">
            <ul className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-3 px-6 font-sans text-[12px] uppercase tracking-[0.2em] text-gold">
              <li>AV-ready hall for 50</li>
              <li>High-speed connectivity</li>
              <li>Working lunch</li>
            </ul>
          </section>
        )}

        <section className="bg-terracotta py-20">
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-6 text-center">
            <h2 className="font-display text-3xl uppercase tracking-[0.06em] text-olive md:text-4xl">
              Plan your {e.title}
            </h2>
            <div className="flex flex-wrap justify-center gap-3">
              <Button asChild size="pill" className="bg-gold text-olive hover:bg-gold/85">
                <Link href="/#book">
                  Plan your {e.title}
                  <ArrowUpRight className="size-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="pill"
                variant="outline"
                className="border-olive bg-transparent text-olive hover:bg-olive/10"
              >
                <a
                  href={whatsappLink(`Hi Aaroha, I'd like to plan a ${e.title} at the estate.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp us
                </a>
              </Button>
            </div>
          </div>
        </section>

        <section className="bg-cream py-20">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="font-display text-2xl uppercase tracking-[0.1em] text-olive">
              Other experiences
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {others.map((o) => (
                <Link
                  key={o.slug}
                  href={`/experiences/${o.slug}/`}
                  className="group block overflow-hidden rounded-[18px] border border-line bg-white transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative aspect-[16/10]">
                    <Image
                      src={asset(o.hero)}
                      alt={`${o.title} at Aaroha estate`}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <span className="font-display text-sm tracking-[0.2em] text-gold">{o.number}</span>
                    <h3 className="mt-2 font-display text-lg uppercase tracking-[0.06em] text-olive">
                      {o.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
