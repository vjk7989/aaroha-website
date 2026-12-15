import Image from "next/image";
import Link from "next/link";
import { asset } from "@/lib/asset";
import type { Post } from "@/lib/blog";

export function BlogCard({ post }: { post: Post }) {
  return (
    <Link href={`/blog/${post.slug}/`} className="group block h-full">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[16px]">
        <Image
          src={asset(post.image)}
          alt={post.imageAlt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition duration-500 group-hover:scale-[1.04]"
        />
      </div>
      <p className="mt-5 font-sans text-xs text-olive/60">
        <time dateTime={post.date}>
          {new Date(post.date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </time>
        {" • "}
        {post.readingMinutes} min read
      </p>
      <h3 className="mt-2 font-display text-xl leading-snug text-olive">{post.title}</h3>
      <p className="mt-2 font-sans text-sm leading-relaxed text-olive/70">{post.description}</p>
      <span className="mt-3 inline-block font-sans text-sm font-medium text-gold">
        Read the article
      </span>
    </Link>
  );
}
