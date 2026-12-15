import type { MetadataRoute } from "next";
import { experiences } from "@/lib/experiences";
import { posts } from "@/lib/blog";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: absoluteUrl("/"), lastModified, priority: 1 },
    ...experiences.map((e) => ({
      url: absoluteUrl(`/experiences/${e.slug}/`),
      lastModified,
      priority: 0.8,
    })),
    { url: absoluteUrl("/contact/"), lastModified, priority: 0.7 },
    { url: absoluteUrl("/gallery/"), lastModified, priority: 0.6 },
    { url: absoluteUrl("/blog/"), lastModified, priority: 0.6 },
    ...posts.map((p) => ({
      url: absoluteUrl(`/blog/${p.slug}/`),
      lastModified,
      priority: 0.5,
    })),
  ];
}
