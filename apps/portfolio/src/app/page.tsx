import Image from "next/image";
import { ArrowRight, FileText, Mail } from "lucide-react";
import { Github } from "@/components/brand-icons";
import { links, profile, siteUrl, skills, work } from "@/data/profile";
import { getPosts } from "@/data/posts";
import { BottomBar } from "@/components/bottom-bar";
import { EdgeFade } from "@/components/edge-fade";
import { Highlights } from "@/components/highlights";
import { PageColumn, SectionTitle } from "@/components/page-column";
import { SiteFooter } from "@/components/site-footer";
import { ThemeToggle } from "@/components/theme-toggle";
import { iconButton } from "@/lib/icon-button";
import { LabList } from "@/components/lab/lab-list";
import Link from "next/link";

const strong = "font-medium text-foreground";
const action =
  "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full px-2 text-sm font-medium transition-colors min-[360px]:gap-2 min-[360px]:px-3 sm:px-4";

/** A highlighter stroke over a key phrase; it swipes across once on load (`.marker` in globals.css). */
function Mark({ delay, children }: { delay: number; children: React.ReactNode }) {
  return (
    <mark className={`marker whitespace-nowrap ${strong}`} style={{ "--delay": `${delay}s` } as React.CSSProperties}>
      {children}
    </mark>
  );
}

function Intro() {
  return (
    <header className="flex flex-col gap-5">
      <div className="flex items-center gap-2 min-[360px]:gap-3.5">
        <Image
          src="/avatar.webp"
          alt=""
          width={56}
          height={56}
          priority
          className="size-12 min-[360px]:size-14 rounded-[10px] object-cover"
        />
        <div className="flex-1">
          <h1 className="text-2xl leading-8 font-semibold tracking-tight text-foreground">{profile.name}</h1>
          <p className="text-[13px] leading-6 text-muted min-[360px]:text-sm sm:text-base">{profile.role}</p>
        </div>
        <ThemeToggle />
      </div>
      <p className="focus-in flex w-fit items-center gap-2.5 rounded-2xl bg-surface px-3.5 py-1.5 text-sm leading-5 text-foreground">
        <span className="size-2 shrink-0 rounded-full bg-new ring-4 ring-new/10" aria-hidden="true" />
        {profile.availability}
      </p>
      <div className="flex flex-col gap-3 text-base leading-6 text-pretty text-muted">
        <p className="focus-in" style={{ "--delay": "0.1s" } as React.CSSProperties}>
          I’m based in <span className={strong}>Islamabad</span> and have spent{" "}
          <Mark delay={0.7}>8+ years</Mark> building web and mobile products, from React Native
          apps to the APIs behind them.
        </p>
        <p className="focus-in" style={{ "--delay": "0.2s" } as React.CSSProperties}>
          I led the frontend rebuild of an HR platform used by{" "}
          <span className={strong}>PepsiCo and Intel</span>. Key pages now load{" "}
          <Mark delay={0.95}>35% faster</Mark>.
        </p>
        <p className="focus-in" style={{ "--delay": "0.3s" } as React.CSSProperties}>
          Today I lead frontend development for <span className={strong}>Auspira</span> at Nexora AI.
          I’m also building{" "}
          <a href={links.grid} className="underline underline-offset-4">
            <Mark delay={1.2}>Grid</Mark>
          </a>
          , an open-source workspace for developers and AI agents, now in public beta.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <a href={links.email} className={`${action} bg-foreground text-background hover-capable:hover:opacity-85`}>
          <Mail className="size-4" aria-hidden="true" />
          Email me
        </a>
        <a
          href={links.cv}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View CV (PDF, opens in a new tab)"
          className={`${action} border border-line hover-capable:hover:bg-surface`}
        >
          <FileText className="size-4" aria-hidden="true" />
          View CV
        </a>
        <a href={links.github} className={`${action} text-muted hover-capable:hover:text-foreground`}>
          <Github className="hidden size-4 sm:block" aria-hidden="true" />
          GitHub
        </a>
      </div>
    </header>
  );
}

async function Writing() {
  const posts = await getPosts();
  if (posts.length === 0) return null;
  return (
    <section id="writing" className="flex scroll-mt-16 flex-col">
      <SectionTitle>Writing</SectionTitle>
      <div className="h-4" />
      {posts.map((post) => (
        <a
          key={post.slug}
          href={post.url}
          className="reveal group dotted-t flex items-center gap-4 py-4 last:dotted-y"
        >
          {post.thumbnail ? (
            <Image
              src={post.thumbnail}
              alt={`Cover image for ${post.title}`}
              width={80}
              height={64}
              sizes="80px"
              className="h-16 w-20 shrink-0 rounded-lg object-cover"
            />
          ) : (
            <span className="h-16 w-20 shrink-0 rounded-lg bg-linear-to-r from-raised to-chip" />
          )}
          <div className="flex flex-1 flex-col gap-1 text-sm leading-5 sm:text-base sm:leading-6">
            <p className="font-medium text-foreground">{post.title}</p>
            <p className="max-w-[400px] text-muted">{post.excerpt}</p>
          </div>
          <span
            className={`${iconButton} group-hover:bg-raised group-hover:text-foreground`}
            aria-hidden="true"
          >
            <ArrowRight className="size-4" strokeWidth={1.5} />
          </span>
        </a>
      ))}
    </section>
  );
}

function Lab() {
  return (
    <section id="lab" className="flex scroll-mt-16 flex-col">
      <div className="flex items-end justify-between gap-4">
        <SectionTitle>Lab</SectionTitle>
        <Link
          href="/lab"
          className="flex items-center gap-1.5 pb-1 text-[13px] leading-4 text-muted transition-colors hover-capable:hover:text-foreground"
        >
          All experiments
          <ArrowRight className="size-3.5" strokeWidth={1.5} />
        </Link>
      </div>
      <p className="mt-2 max-w-[440px] text-base leading-6 text-muted">
        Small experiments in interaction design, animation and rendering.
      </p>
      <div className="h-5" />
      <LabList />
    </section>
  );
}

function Work() {
  return (
    <section id="work" className="flex scroll-mt-16 flex-col">
      <SectionTitle>Work</SectionTitle>
      <div className="h-6" />
      <ol className="flex flex-col">
        {work.map((job, i) => {
          const current = job.to === "Now";
          const last = i === work.length - 1;
          return (
            <li
              key={job.company}
              className="reveal relative grid grid-cols-[20px_1fr] gap-x-3 pb-9 text-base leading-6 last:pb-0"
            >
              {/* The rail: one dot per role, joined by a dotted trail down to the next. */}
              {last ? null : (
                <span className="absolute top-4 -bottom-1 left-[9px] w-[2px] bg-[radial-gradient(circle,var(--faint)_0.8px,transparent_1.1px)] bg-size-[2px_6px] bg-repeat-y opacity-55" aria-hidden="true" />
              )}
              <span
                className={`relative mt-1.5 size-2 justify-self-center rounded-full ${
                  current ? "bg-new ring-4 ring-new/15" : "border border-faint bg-background"
                }`}
                aria-hidden="true"
              />
              <div className="flex flex-col">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="font-medium text-foreground">{job.company}</span>
                    {job.type ? (
                      <span className="rounded-full border border-line px-2 text-[11px] leading-[18px] text-muted">
                        {job.type}
                      </span>
                    ) : null}
                  </p>
                  <p className="shrink-0 font-mono text-[11px] leading-5 whitespace-nowrap text-faint">
                    {job.from} — {current ? <span className="text-new">Now</span> : job.to}
                  </p>
                </div>
                <p className="text-muted">{job.role}</p>
                <p className="mt-2 max-w-[480px] text-pretty text-muted">{job.summary}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="flex scroll-mt-16 flex-col">
      <SectionTitle>Skills</SectionTitle>
      <div className="h-4" />
      <dl>
        {skills.map(({ area, items }) => (
          <div
            key={area}
            className="reveal dotted-t flex flex-col gap-3 py-4 text-sm leading-5 tracking-[-0.0064em] last:dotted-y md:flex-row md:gap-4"
          >
            <dt className="font-medium text-foreground md:w-[140px] md:shrink-0 md:pt-1">{area}</dt>
            <dd className="flex flex-wrap gap-1.5">
              {items.map((skill) => (
                <span
                  key={skill.name}
                  className="group inline-flex h-7 items-center gap-1.5 rounded-full bg-surface px-2.5 text-[13px] leading-4 text-muted transition-colors hover-capable:hover:bg-raised hover-capable:hover:text-foreground"
                  style={{ "--brand": skill.hex ? `#${skill.hex}` : "var(--foreground)" } as React.CSSProperties}
                >
                  {skill.icon ? (
                    <span
                      aria-hidden="true"
                      className="size-3.5 shrink-0 bg-faint transition-colors duration-300 hover-capable:group-hover:bg-(--brand)"
                      style={{
                        maskImage: `url(/skills/${skill.icon}.svg)`,
                        WebkitMaskImage: `url(/skills/${skill.icon}.svg)`,
                        maskSize: "contain",
                        maskRepeat: "no-repeat",
                        maskPosition: "center",
                      }}
                    />
                  ) : (
                    <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-faint/70" />
                  )}
                  {skill.name}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** Person structured data, so search engines can show a profile result. */
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  description: profile.description,
  url: siteUrl,
  image: `${siteUrl}/avatar.png`,
  email: links.email.replace("mailto:", ""),
  address: { "@type": "PostalAddress", addressLocality: "Islamabad", addressCountry: "PK" },
  worksFor: work.filter((job) => job.to === "Now").map((job) => ({ "@type": "Organization", name: job.company })),
  sameAs: [links.github, links.linkedin, "https://rabtx.dev"],
  knowsAbout: skills.flatMap(({ items }) => items.map((skill) => skill.name)),
};

export default function Home() {
  return (
    <PageColumn>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
      <div className="flex flex-col gap-16 md:gap-[88px]">
        <div className="flex flex-col gap-12 sm:gap-14">
          <Intro />
          <Highlights />
        </div>
        <Lab />
        <Work />
        <Skills />
        <Writing />
        <SiteFooter />
      </div>
      <EdgeFade />
      <BottomBar />
    </PageColumn>
  );
}
