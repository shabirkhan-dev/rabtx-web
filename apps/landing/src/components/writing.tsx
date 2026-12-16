import { FOUNDER_LINKS } from "@/lib/site";
import { PostList } from "./post-list";
import { SectionHeader } from "./ui";

/** Selected articles about the studio. New posts are published on the portfolio. */
export function Writing() {
	return (
		<section id="writing" className="scroll-mt-24 px-4 pb-24 pt-28 sm:px-20 sm:pb-28">
			<SectionHeader chip="Writing" title="Notes from building." />
			<div className="mx-auto mt-16 max-w-[880px]">
				<PostList posts={["synone-a-life-app-that-works-offline", "two-sites-one-bun-workspace", "architecture-for-the-agent-era"]} />
				<div className="mt-10 flex justify-center">
					<a
						href={`${FOUNDER_LINKS.site}/writing`}
						className="inline-flex h-[42px] items-center gap-2 rounded-full bg-surface px-5 text-sm font-semibold transition-opacity hover:opacity-80"
					>
						Read more by Shabir
						<svg viewBox="0 0 16 16" aria-hidden className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5">
							<path strokeLinecap="round" strokeLinejoin="round" d="M3.5 8h9M9 4.5L12.5 8 9 11.5" />
						</svg>
					</a>
				</div>
			</div>
		</section>
	);
}
