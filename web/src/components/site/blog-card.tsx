import Image from "next/image";
import Link from "next/link";
import { asset } from "@/lib/asset";
import type { Post } from "@/lib/blog";

export function BlogCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/blog/${post.slug}/`}
      className="group block h-full overflow-hidden rounded-[18px] border border-line bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={asset(post.image)}
          alt={post.imageAlt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-6">
        <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-gold">
          <time dateTime={post.date}>
            {new Date(post.date).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </time>
          {" · "}
          {post.readingMinutes} min read
        </p>
        <h3 className="mt-3 font-display text-lg uppercase leading-snug tracking-[0.06em] text-olive">
          {post.title}
        </h3>
        <p className="mt-3 font-sans text-sm leading-relaxed text-olive/75">{post.description}</p>
      </div>
    </Link>
  );
}
