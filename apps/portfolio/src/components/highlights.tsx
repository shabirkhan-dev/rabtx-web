"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useState } from "react";
import { ArrowUpRight, Play, Star } from "lucide-react";
import { ProjectMark } from "@/components/project-mark";
import { highlights, type Highlight } from "@/data/profile";
import { SectionTitle } from "@/components/page-column";
import dynamic from "next/dynamic";
import { ProjectActions } from "@/components/project-details";

const ProjectDialog = dynamic(() => import("./project-dialog").then((m) => m.ProjectDialog));

// Keep the homepage mounted for ordinary clicks. Opening a link in another tab
// or reloading renders the same details in a standalone, shareable page.
function ProjectLink({ project, children, className }: {
  project: Highlight;
  children: React.ReactNode;
  className: string;
}) {
  const href = `/projects/${project.id}`;
  return (
    <Link
      href={href}
      prefetch={false}
      aria-haspopup="dialog"
      className={className}
      onNavigate={(event) => {
        event.preventDefault();
        window.history.pushState(null, "", href);
      }}
    >
      {children}
    </Link>
  );
}

function GridDemo() {
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <a className="block p-5 underline" href="https://github.com/Rabtx/grid/releases/tag/v0.2.0-beta">
        Watch the Grid demo on GitHub
      </a>
    );
  }

  return playing ? (
    <video
      src="/projects/grid-demo.mp4"
      aria-label="Grid demo showing task assignment, code review and mobile access"
      autoPlay
      muted
      controls
      playsInline
      onError={() => setFailed(true)}
      className="aspect-video w-full rounded-xl bg-black"
    />
  ) : (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className="group relative flex aspect-video w-full cursor-pointer items-end justify-start overflow-hidden rounded-xl bg-black p-3 sm:p-5"
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized static asset */}
      <img src="/projects/cards/grid-board.webp" width={800} height={500} fetchPriority="high" alt="" className="absolute inset-0 size-full object-cover object-top" />
      <span aria-hidden className="absolute inset-0 bg-linear-to-t from-black/75 via-transparent to-transparent" />
      <span className="relative flex items-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-medium text-black shadow-lg motion-safe:transition-transform hover-capable:group-hover:scale-105">
        <Play aria-hidden className="size-4 fill-current" /> Play demo
        <span className="font-mono text-xs text-black/65">0:55</span>
      </span>
    </button>
  );
}

function FeaturedGrid({ project }: { project: Highlight }) {
  return (
    <article className="rounded-[20px] border border-line bg-inset p-1.5">
      <ProjectLink project={project} className="group block rounded-xl px-3 pt-2.5 pb-4">
        <div className="flex items-center gap-2">
          <ProjectMark id={project.id} />
          <h3 className="text-xl font-semibold tracking-tight group-hover:underline">{project.name}</h3>
          <ArrowUpRight aria-hidden className="size-4 text-muted" />
          <span className="ml-auto flex items-center gap-1.5 text-xs font-medium text-amber-800 dark:text-[#ffda7b]">
            <Star aria-hidden className="size-3.5 fill-current" /> Featured
          </span>
        </div>
        <p className="mt-2 text-[15px] leading-[22px] text-pretty text-muted">{project.preview}</p>
      </ProjectLink>
      <GridDemo />
      <div className="flex flex-col gap-3.5 px-3 pt-4 pb-3">
        <p className="text-[15px] leading-[22px] text-pretty text-muted">
          I built a <span className="font-medium text-foreground">Rust runner</span> so agents keep working when you close the browser. It streams edits and test results over WebSockets. Each teammate works in a separate Docker container.
        </p>
        <div className="flex flex-wrap items-center justify-between gap-x-2">
          <ProjectActions project={project} compact />
          <ProjectLink project={project} className="inline-flex min-h-11 items-center gap-1 text-sm font-medium hover:underline">
            <span className="min-[480px]:hidden">Details</span><span className="hidden min-[480px]:inline">Project details</span> <ArrowUpRight aria-hidden className="hidden size-4 min-[350px]:block" />
          </ProjectLink>
        </div>
      </div>
    </article>
  );
}

export function Highlights() {
  const path = usePathname();
  const open = highlights.find((project) => path === `/projects/${project.id}`);
  const grid = highlights.find((project) => project.id === "grid");
  const others = highlights.filter((project) => project !== grid);

  return (
    <>
      <section id="highlights" className="flex scroll-mt-8 flex-col gap-4" aria-labelledby="projects-title">
        <SectionTitle><span id="projects-title">Projects</span></SectionTitle>
        {grid && <FeaturedGrid project={grid} />}
        <Suspense fallback={null}>
          <div className="other-projects grid grid-cols-1 gap-4 min-[560px]:grid-cols-2">
            {others.map((project, i) => (
              <ProjectLink
                key={project.id}
                project={project}
                className={`group flex min-w-0 flex-col rounded-[18px] border border-line bg-inset p-1.5 transition-colors hover-capable:hover:border-faint/50 hover-capable:hover:bg-surface motion-safe:active:scale-[.99] ${
                  i === others.length - 1 && i % 2 === 0 ? "min-[560px]:col-span-2 min-[560px]:flex-row min-[560px]:items-center min-[560px]:gap-4 min-[560px]:[&>img]:max-w-[48%]" : ""
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized static asset */}
                <img
                  src={project.image.replace("/projects/", "/projects/cards/")}
                  alt=""
                  width={800}
                  height={500}
                  loading="lazy"
                  className="aspect-[16/10] w-full rounded-xl bg-surface object-contain"
                />
                <div className="flex flex-1 flex-col gap-2 px-2 pt-3 pb-2.5">
                  <div className="flex items-center gap-2">
                    <ProjectMark id={project.id} />
                    <h3 className="flex-1 font-medium tracking-tight">{project.name}</h3>
                    <span className="font-mono text-[11px] text-muted">{project.year}</span>
                    <ArrowUpRight aria-hidden className="size-4 text-muted group-focus-visible:text-foreground hover-capable:group-hover:text-foreground" />
                  </div>
                  <p className="text-[15px] leading-[22px] text-pretty text-muted">{project.preview}</p>
                </div>
              </ProjectLink>
            ))}
          </div>
        </Suspense>
      </section>
      {open && <ProjectDialog project={open} />}
    </>
  );
}
