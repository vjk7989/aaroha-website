import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/site/nav";
import { Footer } from "@/components/site/footer";
import { FinalCta } from "@/components/site/final-cta";
import { BlogCard } from "@/components/site/blog-card";
import { ArticleBody } from "@/components/site/article-body";
import { Button } from "@/components/ui/button";
import { asset } from "@/lib/asset";
import { getPost, posts, relatedPosts } from "@/lib/blog";
import { absoluteUrl } from "@/lib/seo";
import { whatsappLink } from "@/lib/whatsapp";

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const image = absoluteUrl(post.image);
  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: `/blog/${post.slug}/` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: absoluteUrl(`/blog/${post.slug}/`),
      publishedTime: post.date,
      authors: ["Aaroha"],
      images: [{ url: image }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [image],
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const url = absoluteUrl(`/blog/${post.slug}/`);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      dateModified: post.date,
      image: absoluteUrl(post.image),
      keywords: post.keywords.join(", "),
      mainEntityOfPage: url,
      author: { "@type": "Organization", name: "Aaroha" },
      publisher: { "@type": "Organization", name: "Aaroha", url: absoluteUrl("/") },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Journal", item: absoluteUrl("/blog/") },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
  ];

  return (
    <>
      <Nav />
      <main>
        <article className="bg-white pb-20 pt-32">
          <div className="mx-auto max-w-[720px] px-5 md:px-8">
            <nav aria-label="Breadcrumb" className="font-sans text-xs text-olive/70">
              <Link href="/" className="hover:text-gold-ink">Home</Link>
              <span className="mx-2">›</span>
              <Link href="/blog/" className="hover:text-gold-ink">Journal</Link>
              <span className="mx-2">›</span>
              <span aria-current="page">{post.title}</span>
            </nav>
            <h1 className="mt-8 font-display text-4xl font-normal leading-[1.05] tracking-[-0.01em] text-olive md:text-[52px]">
              {post.title}
            </h1>
            <p className="mt-5 font-sans text-xs text-olive/60">
              <time dateTime={post.date}>
                {new Date(post.date).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </time>
              {" • "}
              {post.readingMinutes} min read
            </p>
            <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-[24px]">
              <Image
                src={asset(post.image)}
                alt={post.imageAlt}
                fill
                priority
                sizes="(min-width: 768px) 768px, 100vw"
                className="object-cover"
              />
            </div>
            <aside className="mt-10 rounded-[20px] border border-line bg-cream p-7">
              <h2 className="font-display text-xl text-olive">
                Key takeaways
              </h2>
              <ul className="mt-4 space-y-3">
                {post.takeaways.map((t) => (
                  <li key={t} className="flex gap-3 font-sans text-sm leading-relaxed text-olive/85">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" />
                    {t}
                  </li>
                ))}
              </ul>
            </aside>
            <div className="mt-10">
              <ArticleBody blocks={post.body} />
            </div>
            <div className="mt-14 rounded-[24px] border border-line bg-cream p-8 text-center md:p-10">
              <p className="font-serif text-xl italic text-olive">
                Come for the reason you&apos;re marking.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Button asChild size="pill" className="bg-olive text-white hover:bg-olive/90">
                  <Link href="/#book">Request your dates</Link>
                </Button>
                <Button
                  asChild
                  size="pill"
                  variant="outline"
                  className="border-line bg-white text-olive hover:bg-white hover:text-gold-ink"
                >
                  <a
                    href={whatsappLink("Hi Aaroha, I read your journal and would like to plan an occasion at the estate.")}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp us
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </article>
        <section className="bg-white pb-20 md:pb-28">
          <div className="mx-auto max-w-[1240px] px-5 md:px-8">
            <h2 className="font-display text-3xl font-normal tracking-[-0.01em] text-olive">
              Keep reading
            </h2>
            <div className="mt-8 grid gap-8 md:grid-cols-2">
              {relatedPosts(post.slug, 2).map((p) => (
                <BlogCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
        <FinalCta />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
