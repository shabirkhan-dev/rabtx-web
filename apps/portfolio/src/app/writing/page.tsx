import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Rss } from "lucide-react";
import { PageColumn } from "@/components/page-column";
import { PostGrid } from "@/components/post-grid";
import { SiteFooter } from "@/components/site-footer";
import { ThemeToggle } from "@/components/theme-toggle";
import { getPosts } from "@/data/posts";
import { profile } from "@/data/profile";

const description = "Shabir Khan’s notes on building web and mobile apps, working with AI agents and running software in production.";

export const metadata: Metadata = {
  title: "Writing",
  description,
  alternates: { canonical: "/writing" },
  openGraph: { title: `Writing by ${profile.name}`, description, url: "/writing", type: "website" },
};

export default async function WritingPage() {
  return (
    <PageColumn wide>
      <nav className="flex items-center justify-between text-sm text-muted" aria-label="Writing">
        <Link href="/" className="inline-flex min-h-11 items-center gap-2 hover:text-foreground">
          <ArrowLeft aria-hidden className="size-4" /> {profile.name}
        </Link>
        <ThemeToggle />
      </nav>
      <div className="mt-8 flex items-center justify-between">
        <h1 className="font-hand text-[44px] leading-tight">Writing</h1>
        <a href="/writing/feed.xml" className="inline-flex min-h-11 items-center gap-2 text-sm text-muted hover:text-foreground">
          <Rss aria-hidden className="size-4" /> RSS
        </a>
      </div>
      <PostGrid posts={await getPosts()} />
      <div className="mt-20"><SiteFooter /></div>
    </PageColumn>
  );
}
