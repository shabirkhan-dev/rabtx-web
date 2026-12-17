import type { MetadataRoute } from "next";
import { getPosts } from "@/data/posts";
import { highlights, siteUrl } from "@/data/profile";
import { experiments } from "@/data/lab";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();
  return [
    { url: `${siteUrl}/`, changeFrequency: "monthly", priority: 1 },
    ...highlights.map(({ id }) => ({
      url: `${siteUrl}/projects/${id}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${siteUrl}/writing`, changeFrequency: "monthly", priority: 0.8 },
    ...posts.map((post) => ({
      url: `${siteUrl}/writing/${post.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
    { url: `${siteUrl}/lab`, changeFrequency: "monthly", priority: 0.8 },
    ...experiments.map((e) => ({
      url: `${siteUrl}/lab/${e.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
