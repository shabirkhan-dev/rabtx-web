import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatPostDate, type Post } from "@/data/posts";
import { ArticleCover } from "./article-cover";

export function PostGrid({ posts }: { posts: Post[] }) {
  return (
    <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-6 empty:hidden min-[370px]:gap-x-4 sm:gap-x-5 sm:gap-y-7">
      {posts.map((post, index) => (
        <li key={post.slug} className="min-w-0">
          <Link href={`/writing/${post.slug}`} className="group flex h-full flex-col rounded-xl">
            <ArticleCover slug={post.slug} index={index} />
            <span className="mt-2.5 flex items-center justify-between text-muted">
              <time dateTime={post.publishedAt} className="font-mono text-[11px] sm:text-xs">
                {formatPostDate(post.publishedAt)}
              </time>
              <ArrowUpRight
                aria-hidden
                className="size-4 group-hover:text-foreground motion-safe:transition-transform hover-capable:motion-safe:group-hover:translate-x-0.5 hover-capable:motion-safe:group-hover:-translate-y-0.5"
              />
            </span>
            <span className="mt-1 text-sm leading-5 font-medium text-balance tracking-tight [overflow-wrap:anywhere] min-[370px]:text-[15px] sm:text-[17px] sm:leading-[23px]">
              {post.title}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
