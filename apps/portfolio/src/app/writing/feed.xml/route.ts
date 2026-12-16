import { getPosts } from "@/data/posts";
import { siteUrl } from "@/data/profile";

export const dynamic = "force-static";

/** Escapes text for XML element content and attributes. */
function xml(text: string) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export async function GET() {
  const posts = await getPosts();
  const items = posts
    .map((post) => {
      const url = `${siteUrl}/writing/${post.slug}`;
      return `
    <item>
      <title>${xml(post.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate>
      <description>${xml(post.description)}</description>
      <author>shabirkhan.dev@gmail.com (Shabir Khan)</author>${
        post.cover ? `\n\t\t\t<media:content url="${siteUrl}${xml(post.cover)}" medium="image" />` : ""
      }
    </item>`;
    })
    .join("");

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>Shabir Khan — Writing</title>
    <link>${siteUrl}/writing</link>
    <atom:link href="${siteUrl}/writing/feed.xml" rel="self" type="application/rss+xml" />
    <description>Software engineering and product design notes by Shabir Khan.</description>
    <language>en</language>
    <lastBuildDate>${posts[0] ? new Date(posts[0].publishedAt).toUTCString() : ""}</lastBuildDate>${items}
  </channel>
</rss>
`;

  return new Response(body, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
