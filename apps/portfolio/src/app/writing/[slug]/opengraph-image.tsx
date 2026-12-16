import { notFound } from "next/navigation";
import { formatPostDate, getPosts } from "@/data/posts";
import { ogCard, ogSize } from "@/lib/og-card";

export const size = ogSize;
export const contentType = "image/png";

export default async function PostImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = (await getPosts()).find((entry) => entry.slug === slug);
  if (!post) notFound();
  return ogCard({ title: post.title, subtitle: `Writing · ${formatPostDate(post.publishedAt)}` });
}
