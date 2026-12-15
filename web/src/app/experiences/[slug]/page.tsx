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

const pillPrimary =
  "inline-flex h-11 items-center gap-2 rounded-full bg-olive px-6 font-sans text-[13px] font-medium text-white transition hover:bg-olive/90";
const pillOutline =
  "inline-flex h-11 items-center gap-2 rounded-full border border-line bg-white px-6 font-sans text-[13px] font-medium text-olive transition hover:border-olive";
const wrap = "mx-auto max-w-[1240px] px-5 md:px-8";

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <div
      className={`flex items-center gap-3 font-sans text-[11px] font-medium uppercase tracking-[0.2em] ${light ? "text-white/80" : "text-olive/70"}`}
    >
      <span className="size-1.5 rounded-full bg-gold" />
      {children}
    </div>
  );
}

function Rows({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 divide-y divide-line border-y border-line">
      {items.map((it) => (
        <li key={it} className="py-3.5 font-sans text-[15px] leading-relaxed text-olive/80">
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
        <section className="relative mx-2 mt-[72px] flex h-[70svh] min-h-[520px] items-end overflow-hidden rounded-[24px] bg-olive md:mx-3">
          <Image
            src={asset(e.hero)}
            alt={`${e.title} at Aaroha estate`}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/10" />
          <div className="relative w-full p-6 md:p-12">
            <Eyebrow light>Experience {e.number}</Eyebrow>
            <h1 className="mt-5 max-w-[18ch] font-display text-5xl leading-[1.05] tracking-[-0.01em] text-white md:text-[72px]">
              {e.title}
            </h1>
            <span className="mt-6 inline-block rounded-full border border-white/30 bg-white/10 px-4 py-2 font-sans text-[13px] text-white backdrop-blur-md">
              {e.format}
            </span>
          </div>
        </section>

        <section className="bg-white py-20 md:py-28">
          <div className={`${wrap} grid gap-12 md:grid-cols-2 md:gap-16`}>
            <Reveal>
              <p className="font-sans text-xl leading-relaxed text-olive">{e.story}</p>
              <ul className="mt-8 flex flex-wrap gap-2">
                {e.chips.map((c) => (
                  <li
                    key={c}
                    className="rounded-full bg-cream px-4 py-1.5 font-sans text-xs text-olive/80"
                  >
                    {c}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-display text-2xl text-olive">The experience</h2>
              <Rows items={e.experience} />
              <h2 className="mt-10 font-display text-2xl text-olive">Added value</h2>
              <Rows items={e.addedValue} />
            </Reveal>
          </div>
        </section>

        {e.timeline && (
          <section className="bg-cream py-20 md:py-28">
            <div className={`${wrap} grid gap-5 md:grid-cols-3`}>
              {e.timeline.map((t, i) => (
                <Reveal key={t.time} delay={i * 0.08}>
                  <div className="h-full rounded-[20px] border border-line bg-white p-7">
                    <span className="flex size-9 items-center justify-center rounded-full bg-gold/15 font-sans text-xs tabular-nums text-gold">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="mt-8 font-sans text-[11px] uppercase tracking-[0.2em] text-olive/60">
                      {t.time}
                    </p>
                    <h3 className="mt-2 font-display text-xl text-olive">{t.title}</h3>
                    <p className="mt-2 font-sans text-sm text-olive/70">{t.note}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        <section className="bg-white py-20">
          <div className={`${wrap} grid gap-5 md:grid-cols-2`}>
            {photos.map((p, i) => (
              <Reveal key={p} delay={i * 0.08}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[20px]">
                  <Image
                    src={asset(p)}
                    alt={`${e.title} at Aaroha estate, view ${i + 1}`}
                    fill
                    sizes="(min-width: 768px) 600px, 100vw"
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
            <section className="bg-white py-20 md:py-28">
              <div className={wrap}>
                <h2 className="font-display text-4xl leading-[1.05] tracking-[-0.01em] text-olive md:text-[56px]">
                  Wellness programmes.
                </h2>
                <div className="mt-10 grid gap-5 md:grid-cols-3">
                  {(
                    [
                      ["Practitioners", wellnessProgrammes.practitioners],
                      ["Formats", wellnessProgrammes.formats],
                      ["Best paired with", wellnessProgrammes.pairedWith],
                    ] as const
                  ).map(([h, items]) => (
                    <div key={h} className="rounded-[20px] border border-line bg-cream p-7">
                      <h3 className="font-display text-xl text-olive">{h}</h3>
                      <Rows items={[...items]} />
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        {e.slug === "corporate" && (
          <section className="bg-cream py-16">
            <ul className={`${wrap} grid gap-5 md:grid-cols-3`}>
              {["AV-ready hall for 50", "High-speed connectivity", "Working lunch"].map((h) => (
                <li
                  key={h}
                  className="flex items-center gap-3 rounded-[20px] border border-line bg-white p-6 font-sans text-sm text-olive"
                >
                  <span className="size-1.5 rounded-full bg-gold" />
                  {h}
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="bg-white py-10 md:py-16">
          <div className={wrap}>
            <div className="rounded-[24px] bg-cream px-6 py-14 text-center md:py-20">
              <h2 className="mx-auto max-w-[20ch] font-display text-4xl leading-[1.05] tracking-[-0.01em] text-olive md:text-[56px]">
                Plan your {e.title}
              </h2>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link href="/#book" className={pillPrimary}>
                  Plan your {e.title}
                  <ArrowUpRight className="size-4 text-gold" />
                </Link>
                <a
                  href={whatsappLink(`Hi Aaroha, I'd like to plan a ${e.title} at the estate.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={pillOutline}
                >
                  WhatsApp us
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className={wrap}>
            <Eyebrow>Keep exploring</Eyebrow>
            <h2 className="mt-5 font-display text-4xl leading-[1.05] tracking-[-0.01em] text-olive md:text-[56px]">
              Other experiences
            </h2>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {others.map((o) => (
                <Link key={o.slug} href={`/experiences/${o.slug}/`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[20px]">
                    <Image
                      src={asset(o.hero)}
                      alt={`${o.title} at Aaroha estate`}
                      fill
                      sizes="(min-width: 768px) 400px, 100vw"
                      className="object-cover transition duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <p className="mt-5 font-sans text-[11px] uppercase tracking-[0.2em] text-olive/60">
                    {o.number} · {o.format}
                  </p>
                  <h3 className="mt-1 font-display text-[22px] text-olive">{o.title}</h3>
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
