# Portfolio Blog

A portfolio and blog built with Next.js App Router, TypeScript and Tailwind CSS,
with the design from the "Portfolio" page of the Rabtx Figma file. Profile, projects and work
live in `src/data/profile.ts`. Articles live in `content/writing` alongside this app.

## Getting Started

Install dependencies with Bun:

```bash
bun install
```

Optionally set the public site URL:

```bash
cp .env.example .env
```

Run the development server:

```bash
bun dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

| Variable | Required | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Optional | Public URL for sitemap/metadata. |

## Publishing an article

Add a Markdown file to `apps/portfolio/content/writing`. Use a lowercase, hyphenated
filename such as `offline-sync.md`. The filename becomes the slug unless you specify
one in the front matter. Keep published slugs stable so old links continue to work.

```md
---
title: "Offline sync in Synone"
publishedAt: 2026-11-03
standfirst: "How edits survive a dropped connection."
draft: true
---

Write the article here.
```

Remove `draft: true` to publish at the next build. An optional `cover` can point to a
local screenshot such as `/writing/offline-sync.jpg` in `public/writing`. The cards use
illustrations from `src/components/article-cover.tsx` with a geometric fallback.

The same files supply the four most recent articles on the home page, the archive
at `/writing`, the individual reading pages, the sitemap and `/writing/feed.xml`.
The portfolio handles legacy `/blog` paths. RabtX forwards old writing links here.
Publishing a new post only requires deploying the portfolio.

## Useful Commands

```bash
bun dev        # start the dev server
bun run build  # production build
bun run lint   # lint
```

## Deploy on Vercel

Push to GitHub and import in Vercel (`bun install` / `bun run build`). Set
`NEXT_PUBLIC_SITE_URL` if you want absolute sitemap/metadata URLs.
