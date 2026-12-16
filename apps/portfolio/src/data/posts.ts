import "server-only";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { cache } from "react";
import matter from "gray-matter";

const directory = path.join(process.cwd(), "content", "writing");

export type Post = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  readingTime: string;
  cover?: string;
  body: string;
};

async function readPost(file: string): Promise<Post | null> {
  const { data, content } = matter(await readFile(path.join(directory, file), "utf8"));
  if (data.draft === true || data.status === "draft") return null;
  const slug = data.slug ?? file.slice(0, -3);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || !data.title || !data.publishedAt || !content.trim()) {
    throw new Error(`Check the slug, title, publishedAt and article body in ${file}`);
  }
  const body = content.trim().replace(/^::lead\s+/gm, "").replace(/^>\s*\[!NOTE\]\s*/gm, "> ");
  const words = body.replace(/```[\s\S]*?```/g, " ").split(/\s+/).length;
  return {
    slug,
    title: data.title,
    description: data.standfirst || data.excerpt || "",
    publishedAt: new Date(data.publishedAt).toISOString(),
    readingTime: `${Math.max(1, Math.round(words / 200))} min read`,
    cover: data.cover,
    body,
  };
}

// Resolve URLs against published entries only. Never use request parameters as file paths.
export const getPosts = cache(async () => {
  const files = (await readdir(directory)).filter((file) => file.endsWith(".md")).sort();
  const posts = (await Promise.all(files.map(readPost))).filter((post) => post !== null);
  if (new Set(posts.map(({ slug }) => slug)).size !== posts.length) {
    throw new Error("Duplicate article slug in content/writing");
  }
  return posts.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
});

export function formatPostDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
  });
}
