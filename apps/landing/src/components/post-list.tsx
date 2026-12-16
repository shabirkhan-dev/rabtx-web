import { articleTitles, type ArticleSlug } from "@/lib/posts";
import { FOUNDER_LINKS } from "@/lib/site";
import { ArrowIcon } from "./icons";

export function PostList({ posts, className = "" }: { posts: ArticleSlug[]; className?: string }) {
	return (
		<ul className={`border-t border-line ${className}`}>
			{posts.map((slug) => (
				<li key={slug} className="border-b border-line">
					<a href={`${FOUNDER_LINKS.site}/writing/${slug}`} className="flex items-center justify-between gap-4 py-5 font-medium hover:text-accent-ink">
						{articleTitles[slug]}
						<ArrowIcon />
					</a>
				</li>
			))}
		</ul>
	);
}
