import Image from "next/image";
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, FileText, Mail, Plus } from "lucide-react";
import { ClickSound, ListenIntro } from "@/components/intro-audio";
import { Github } from "@/components/brand-icons";
import { links, profile, siteUrl, skills, work } from "@/data/profile";
import { getPosts } from "@/data/posts";
import { ArticleCover } from "@/components/article-cover";
import { BottomBar } from "@/components/bottom-bar";
import { EdgeFade } from "@/components/edge-fade";
import { Highlights } from "@/components/highlights";
import { PageColumn, SectionTitle } from "@/components/page-column";
import { SiteFooter } from "@/components/site-footer";
import { ThemeToggle } from "@/components/theme-toggle";
import { LabList } from "@/components/lab/lab-list";
import Link from "next/link";

const strong = "font-medium text-foreground";
const action =
  "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full px-2 text-sm font-medium transition-colors min-[390px]:gap-2 min-[390px]:px-3 sm:px-4";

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
    <header id="home" className="flex scroll-mt-20 flex-col gap-5">
      <div className="flex items-center gap-2 min-[360px]:gap-2.5 min-[375px]:gap-3.5">
        <Image
          src="/avatar.webp"
          alt=""
          width={56}
          height={56}
          priority
          className="size-10 min-[340px]:size-12 min-[360px]:size-14 rounded-[10px] object-cover"
        />
        <div className="flex-1">
          <h1 className="text-xl min-[360px]:text-2xl leading-8 font-semibold tracking-tight text-foreground">{profile.name}</h1>
          <p className="text-xs leading-5 tracking-tight text-muted min-[340px]:text-[13px] min-[375px]:text-sm sm:text-base">{profile.role}</p>
        </div>
        <div className="flex shrink-0 gap-1.5 [&_button]:relative [&_button]:after:absolute [&_button]:after:-inset-x-[3px] [&_button]:after:-inset-y-1.5">
          <ClickSound />
          <ThemeToggle />
        </div>
      </div>
      <p className="focus-in flex items-center gap-2.5 pl-1 text-sm leading-5 text-muted">
        <span className="size-2 shrink-0 rounded-full bg-new ring-4 ring-new/10" aria-hidden="true" />
        {profile.availability}
      </p>
      <div className="flex flex-col gap-3 text-base leading-6 text-balance text-muted">
        <p className="focus-in" style={{ "--delay": "0.1s" } as React.CSSProperties}>
          I’m based in <span className={strong}>Islamabad</span>. I’ve spent{" "}
          <Mark delay={0.7}>8+ years</Mark> building web apps, mobile apps and APIs.
        </p>
        <p className="focus-in" style={{ "--delay": "0.2s" } as React.CSSProperties}>
          I led the frontend rebuild of an HR platform used by{" "}
          <span className={`${strong} whitespace-nowrap`}>PepsiCo and Intel</span>. Key pages load{" "}
          <Mark delay={0.95}>35% faster</Mark>.
        </p>
        <p className="focus-in" style={{ "--delay": "0.3s" } as React.CSSProperties}>
          I founded{" "}
          <a className={`${strong} underline decoration-faint/60 underline-offset-4`} href={links.rabtx}>RabtX</a>, where I’m building{" "}
          <a href={links.grid} className="underline underline-offset-4">
            <Mark delay={1.2}>Grid</Mark>
          </a>
          , an open‑source workspace for developers and AI agents.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-1.5 min-[375px]:gap-2 [&>:is(a,button)]:max-sm:grow">
        <a
          href={links.email}
          className={`${action} bg-foreground text-background hover-capable:hover:opacity-85`}
        >
          <Mail className="hidden size-4 min-[350px]:block" aria-hidden />
          Email me
        </a>
        <a
          href={links.cv}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View CV (PDF, opens in a new tab)"
          className={`${action} min-w-11 border border-line hover-capable:hover:bg-surface`}
        >
          <FileText className="hidden size-4 min-[350px]:block" aria-hidden />
          CV
          <ArrowUpRight className="hidden size-3.5 sm:block" aria-hidden />
        </a>
        <a
          href={links.github}
          aria-label="GitHub"
          className="inline-flex max-sm:grow-0! min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-line text-sm font-medium transition-colors hover-capable:hover:bg-surface sm:px-4"
        >
          <Github className="size-4" aria-hidden />
          <span className="hidden sm:inline">GitHub</span>
        </a>
        <ListenIntro text={profile.introduction} />
      </div>
    </header>
  );
}

const postDate = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

async function Writing() {
  const posts = (await getPosts()).slice(0, 4);

  return (
    <section id="writing" className="scroll-mt-8">
      <div className="flex items-center justify-between gap-4">
        <SectionTitle>Writing</SectionTitle>
        <a
          href="https://rabtx.dev/writing"
          className="inline-flex min-h-11 items-center gap-1 text-sm text-muted transition-colors hover-capable:hover:text-foreground"
        >
          All posts <ArrowUpRight aria-hidden className="size-4" />
        </a>
      </div>
      <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-6 empty:hidden min-[370px]:gap-x-4 sm:gap-x-5 sm:gap-y-7">
        {posts.map((post, index) => (
          <li key={post.slug} className="min-w-0">
            <a
              href={post.url}
              className="group flex h-full flex-col rounded-xl"
            >
              <ArticleCover slug={post.slug} index={index} />
              <span className="mt-2.5 flex items-center justify-between text-muted">
                <time dateTime={post.publishedAt} className="font-mono text-[11px] sm:text-xs">
                  {postDate.format(new Date(post.publishedAt))}
                </time>
                <ArrowUpRight
                  aria-hidden
                  className="size-4 group-hover:text-foreground motion-safe:transition-transform hover-capable:motion-safe:group-hover:translate-x-0.5 hover-capable:motion-safe:group-hover:-translate-y-0.5"
                />
              </span>
              <span className="mt-1 text-sm leading-5 font-medium text-balance tracking-tight [overflow-wrap:anywhere] min-[370px]:text-[15px] sm:text-[17px] sm:leading-[23px]">
                {post.title}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Lab() {
  return (
    <section id="lab" className="flex scroll-mt-8 flex-col">
      <div className="flex items-center justify-between gap-4">
        <SectionTitle>Lab</SectionTitle>
        <Link
          href="/lab"
          className="inline-flex min-h-11 items-center gap-1.5 text-sm text-muted transition-colors hover-capable:hover:text-foreground"
        >
          All experiments
          <ArrowRight className="size-3.5" strokeWidth={1.5} />
        </Link>
      </div>
      <p className="mt-2 max-w-[440px] text-base leading-6 text-muted">
        Small experiments in interaction design, animation and rendering.
      </p>
      <div className="h-5" />
      <LabList compact />
    </section>
  );
}

function Work() {
  return (
    <section id="work" className="scroll-mt-8">
      <SectionTitle>Experience</SectionTitle>
      <ol className="mt-6">
        {work.map((job) => (
          <li key={job.company} className="relative flex gap-3 pb-7 last:pb-0 sm:gap-4">
            {job !== work.at(-1) && (
              <span aria-hidden className="absolute top-11 bottom-1.5 left-[19px] w-px bg-line" />
            )}
            {job.logo ? (
              <Image
                src={job.logo}
                alt=""
                width={40}
                height={40}
                className="size-10 shrink-0 rounded-xl bg-white object-contain"
              />
            ) : (
              <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-xl border border-line bg-surface text-lg font-semibold text-muted">
                {job.company === "Freelance" ? <BriefcaseBusiness size={19} /> : job.company[0]}
              </span>
            )}
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                <h3 className="font-medium tracking-tight">{job.company}</h3>
                <p className="font-mono text-[11px] text-muted tabular-nums sm:text-xs">
                  {job.from} — {job.to === "Now" ? (
                    <span className="text-emerald-700 dark:text-new">Now</span>
                  ) : job.to}
                </p>
              </div>
              <p className="mt-0.5 text-sm leading-5 text-pretty text-muted">
                {job.role}{job.type && <span className="whitespace-nowrap"> · {job.type}</span>}
              </p>
              <p className="mt-1.5 text-[15px] leading-[22px] text-pretty text-foreground/80">{job.summary}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="scroll-mt-8">
      <SectionTitle>Skills</SectionTitle>
      <div className="mt-4 grid gap-1">
        {skills.map(({ area, items }) => {
          const lead = items[0];
          return (
            <details
              key={area}
              className="group -mx-2 rounded-2xl open:bg-inset hover-capable:hover:bg-inset sm:-mx-3"
            >
              <summary className="flex cursor-pointer list-none items-center gap-3 rounded-2xl px-2 py-3 focus-visible:outline-2 focus-visible:outline-foreground sm:gap-4 sm:px-3 [&::-webkit-details-marker]:hidden">
                <span
                  aria-hidden
                  className="grid size-10 shrink-0 place-items-center rounded-xl bg-[color-mix(in_srgb,var(--brand)_12%,transparent)]"
                  style={{ "--brand": lead.hex ? `#${lead.hex}` : "var(--foreground)" } as React.CSSProperties}
                >
                  <span
                    className="size-6 bg-[color-mix(in_srgb,var(--brand)_78%,black)] dark:bg-(--brand)"
                    style={{ mask: `url(/skills/${lead.icon}.svg) center / contain no-repeat` }}
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-medium tracking-tight">{area}</span>
                  <span className="mt-0.5 block text-sm leading-5 text-pretty text-muted">
                    {items.slice(0, 3).map(({ name }) => name).join(", ")}
                  </span>
                </span>
                <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-surface text-muted group-open:text-foreground">
                  <Plus className="size-4 group-open:rotate-45 motion-safe:transition-transform" />
                </span>
              </summary>
              <ul className="flex flex-wrap gap-x-4 gap-y-2 pr-3 pb-4 pl-[60px] text-sm text-muted sm:pl-[68px]">
                {items.slice(3).map((skill) => (
                  <li key={skill.name} className="inline-flex items-center gap-1.5">
                    {skill.icon && (
                      <span
                        aria-hidden
                        className="size-3.5 shrink-0 bg-current"
                        style={{ mask: `url(/skills/${skill.icon}.svg) center / contain no-repeat` }}
                      />
                    )}
                    {skill.name}
                  </li>
                ))}
              </ul>
            </details>
          );
        })}
      </div>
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
  sameAs: [links.github, links.linkedin, links.rabtx],
  knowsAbout: skills.flatMap(({ items }) => items.map((skill) => skill.name)),
};

export default function Home() {
  return (
    <PageColumn wide>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
      <div className="flex flex-col gap-14 md:gap-[72px]">
        <div className="flex flex-col gap-5">
          <Intro />
          <Highlights />
        </div>
        <Work />
        <Lab />
        <Skills />
        <Writing />
        <SiteFooter />
      </div>
      <EdgeFade />
      <BottomBar />
    </PageColumn>
  );
}
