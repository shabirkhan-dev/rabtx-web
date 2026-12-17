import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PageColumn, SectionTitle } from "@/components/page-column";
import { PostBody } from "@/components/post-body";
import { PostGrid } from "@/components/post-grid";
import { ThemeToggle } from "@/components/theme-toggle";
import { formatPostDate, getPosts } from "@/data/posts";
import { profile, siteUrl } from "@/data/profile";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getPosts()).map(({ slug }) => ({ slug }));
}

async function findPost({ params }: PageProps<"/writing/[slug]">) {
  const { slug } = await params;
  const posts = await getPosts();
  return posts.find((entry) => entry.slug === slug) ?? notFound();
}

export async function generateMetadata(props: PageProps<"/writing/[slug]">): Promise<Metadata> {
  const post = await findPost(props);
  const url = `/writing/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      siteName: profile.name,
      publishedTime: post.publishedAt,
      authors: [profile.name],
      url,
    },
  };
}

export default async function PostPage(props: PageProps<"/writing/[slug]">) {
  const post = await findPost(props);
  const posts = await getPosts();
  const index = posts.findIndex((entry) => entry.slug === post.slug);
  const more = [...posts.slice(index + 1), ...posts.slice(0, index)].slice(0, 2);
  const url = `${siteUrl}/writing/${post.slug}`;
  const article = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    mainEntityOfPage: url,
    image: `${url}/opengraph-image`,
    author: { "@type": "Person", "@id": `${siteUrl}/#shabir-khan`, name: profile.name, url: siteUrl },
  };

  return (
    <PageColumn wide>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article).replace(/</g, "\\u003c") }} />
      <nav aria-label="Article" className="flex items-center justify-between">
        <Link href="/writing" className="inline-flex min-h-11 items-center gap-2 text-sm text-muted hover:text-foreground">
          <ArrowLeft aria-hidden className="size-4" /> All writing
        </Link>
        <ThemeToggle />
      </nav>
      <article className="mt-8 min-w-0 sm:mt-12">
        <header>
          <h1 className="text-[32px] leading-[1.12] font-semibold tracking-[-0.04em] text-balance sm:text-[44px]">
            {post.title}
          </h1>
          <p className="mt-4 text-[17px] leading-7 text-pretty text-muted sm:text-xl sm:leading-8">{post.description}</p>
          <div className="mt-6 flex items-center gap-3">
            <Link href="/" rel="author" className="group flex items-center gap-3">
              <Image src="/avatar.webp" alt="" width={40} height={40} className="rounded-full" />
              <span className="text-sm font-medium underline-offset-4 group-hover:underline">{profile.name}</span>
            </Link>
            <span className="ml-auto flex flex-col items-end gap-0.5 text-xs text-muted sm:flex-row sm:gap-4 sm:text-sm">
              <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>
              <span>{post.readingTime}</span>
            </span>
          </div>
          {post.cover && (
            <Image src={post.cover} alt="" width={1440} height={900} fetchPriority="high" loading="eager"
              className="mt-8 h-auto w-full rounded-2xl border border-line" />
          )}
        </header>
        <PostBody markdown={post.body} />
      </article>
      <footer className="mt-16">
        {more.length > 0 && (
          <>
            <SectionTitle>Keep reading</SectionTitle>
            <PostGrid posts={more} />
          </>
        )}
        <div className="mt-9 flex items-center justify-between text-sm text-muted">
          <Link href="/writing" className="inline-flex min-h-11 items-center gap-2 hover:text-foreground">
            <ArrowLeft aria-hidden className="size-4" /> All writing
          </Link>
          <Link href="/" className="inline-flex min-h-11 items-center hover:text-foreground">{profile.name}</Link>
        </div>
      </footer>
    </PageColumn>
  );
}
