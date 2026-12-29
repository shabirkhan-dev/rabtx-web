import { Suspense } from "react";
import Image from "next/image";
import { ArrowRight, BriefcaseBusiness, Mail } from "lucide-react";
import { ClickSound, ListenIntro } from "@/components/intro-audio";
import { CvPicker } from "@/components/cv-picker";
import { Github } from "@/components/brand-icons";
import { links, profile, siteUrl, skills, work } from "@/data/profile";
import { getPosts } from "@/data/posts";
import { PostGrid } from "@/components/post-grid";
import { BottomBar } from "@/components/bottom-bar";
import { Skills } from "@/components/skills";
import { Highlights } from "@/components/highlights";
import { PageColumn, SectionTitle } from "@/components/page-column";
import { SiteFooter } from "@/components/site-footer";
import { ThemeToggle } from "@/components/theme-toggle";
import { CompactLabList } from "@/components/lab/compact-list";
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
        <div className="-mr-1.5 flex shrink-0 [&_button]:relative [&_button]:after:absolute [&_button]:after:-inset-1.5 [&_button]:mx-1.5 max-[360px]:[&_button]:mx-1 max-[360px]:[&_button]:after:-inset-x-1">
          <ClickSound />
          <ThemeToggle />
        </div>
      </div>
      <p className="flex items-center gap-2.5 pl-1 text-sm leading-5 text-muted">
        <span className="size-2 shrink-0 rounded-full bg-new ring-4 ring-new/10" aria-hidden="true" />
        {profile.availability}
      </p>
      <div className="flex flex-col gap-3 text-base leading-6 text-pretty text-muted sm:gap-4 sm:text-lg sm:leading-7">
        <p>
          I’ve spent <Mark delay={0.7}>8+ years</Mark> building SaaS platforms, mobile apps and developer tools. At Nexora, I led a team of five frontend engineers.
        </p>
        <p>
          My team at Excelorithm rebuilt the frontend of an HR platform used by{" "}
          <span className={`${strong} whitespace-nowrap`}>PepsiCo and Intel</span>. <span className="whitespace-nowrap">Key pages</span> load{" "}
          <Mark delay={0.95}>35% faster</Mark>.
        </p>
        <p>
          I founded{" "}
          <a className={`${strong} underline decoration-faint/60 underline-offset-4`} href={links.rabtx}>RabtX</a>, where I’m building{" "}
          <a href={links.grid} className="underline underline-offset-4">
            <Mark delay={1.2}>Grid</Mark>
          </a>
          , an AI workspace for software teams, and <span className={strong}>Rahl</span>, an education platform for schools and families.
        </p>
        <p className="text-sm leading-5 sm:text-base">
          Based in <span className={strong}>{profile.location}</span>. Open to remote work or relocation.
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
        <CvPicker className={`${action} min-w-11 border border-line hover-capable:hover:bg-surface`} />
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

async function Writing() {
  const posts = (await getPosts()).slice(0, 4);

  return (
    <section id="writing" className="scroll-mt-8">
      <div className="flex items-center justify-between gap-4">
        <SectionTitle>Writing</SectionTitle>
        <Link
          href="/writing"
          className="inline-flex min-h-11 items-center gap-1.5 text-sm text-muted transition-colors hover-capable:hover:text-foreground"
        >
          All posts <ArrowRight aria-hidden className="size-4" />
        </Link>
      </div>
      <PostGrid posts={posts} />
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
      <CompactLabList />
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
                className={`size-10 shrink-0 rounded-xl bg-white object-contain ${job.company === "Excelorithm" ? "p-1.5" : ""}`}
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

/** Person structured data, so search engines can show a profile result. */
const personJsonLd = {
  "@id": `${siteUrl}/#shabir-khan`,
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  description: profile.description,
  url: siteUrl,
  image: `${siteUrl}/avatar.png`,
  email: links.email.replace("mailto:", ""),
  address: { "@type": "PostalAddress", addressLocality: profile.city, addressCountry: "PK" },
  worksFor: work.filter((job) => job.to === "Now").map((job) => ({ "@type": "Organization", name: job.company, url: job.company === "RabtX" ? links.rabtx : undefined })),
  sameAs: [links.github, links.linkedin],
  knowsAbout: skills.flatMap(({ items }) => items.map((skill) => skill.name)),
};

const profilePage = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: siteUrl,
  name: `${profile.name} — ${profile.role}`,
  mainEntity: personJsonLd,
};

export default function Home() {
  return (
    <PageColumn wide>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePage).replace(/</g, "\\u003c") }}
      />
      <div className="flex flex-col gap-14 md:gap-[72px]">
        <Intro />
        <Highlights />
        <Suspense fallback={null}><Work /></Suspense>
        <Suspense fallback={null}><Lab /></Suspense>
        <Suspense fallback={null}><Skills /></Suspense>
        <Suspense fallback={null}><Writing /></Suspense>
        <Suspense fallback={null}><SiteFooter /></Suspense>
      </div>
      <Suspense fallback={null}><BottomBar /></Suspense>
    </PageColumn>
  );
}
