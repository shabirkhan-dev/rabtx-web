"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { ArrowUpRight, Star } from "lucide-react";
import { ProjectMark } from "@/components/project-mark";
import { highlights, type Highlight } from "@/data/profile";
import { SectionTitle } from "@/components/page-column";
import dynamic from "next/dynamic";
import { ProjectActions } from "@/components/project-details";
import { GridDemo } from "@/components/grid-demo";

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

function FeaturedGrid({ project }: { project: Highlight }) {
  return (
    <article className="rounded-[20px] border border-line bg-inset p-1.5">
      <ProjectLink project={project} className="group block rounded-xl px-3 pt-2.5 pb-4">
        <div className="flex items-center gap-2">
          <ProjectMark id={project.id} />
          <h3 className="text-xl font-semibold tracking-tight group-hover:underline">{project.name}</h3>
          <ArrowUpRight aria-hidden className="size-4 text-muted" />
          <span className="ml-auto flex items-center gap-1.5 text-xs font-medium text-amber-800 dark:text-[#ffda7b]">
            <Star aria-hidden className="size-3.5 fill-current" /> Flagship
          </span>
        </div>
        <p className="mt-2 text-[15px] leading-[22px] text-pretty text-muted">{project.preview}</p>
      </ProjectLink>
      <GridDemo />
      <div className="flex flex-col gap-3.5 px-3 pt-4 pb-3">
        <p className="text-[15px] leading-[22px] text-pretty text-muted">
          <span className="font-medium text-foreground">Plan, build, review and operate</span> in the same workspace. AI teammates work across issues, chats, rooms, documents and automations while keeping humans in control.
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

function FeaturedRahl({ project }: { project: Highlight }) {
  return (
    <article className="rounded-[20px] border border-line bg-inset p-1.5">
      <ProjectLink project={project} className="group block rounded-xl px-3 pt-2.5 pb-4">
        <div className="flex items-center gap-2">
          <ProjectMark id={project.id} />
          <h3 className="text-xl font-semibold tracking-tight group-hover:underline">{project.name}</h3>
          <ArrowUpRight aria-hidden className="size-4 text-muted" />
          <span className="ml-auto flex items-center gap-1.5 text-xs font-medium text-amber-800 dark:text-[#ffda7b]">
            <Star aria-hidden className="size-3.5 fill-current" /> Flagship
          </span>
        </div>
        <p className="mt-2 text-[15px] leading-[22px] text-pretty text-muted">{project.preview}</p>
      </ProjectLink>
      <ProjectLink project={project} className="group relative block overflow-hidden rounded-xl bg-surface">
        {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized project artwork */}
        <img src="/projects/school-os.webp" width={1440} height={900} alt="Rahl school administration preview" loading="lazy" className="aspect-[16/10] w-full object-cover object-top" />
        <span className="absolute bottom-2 left-2 rounded-full border border-white/15 bg-black/75 px-2.5 py-1.5 text-xs font-medium text-white sm:bottom-3 sm:left-3">Administration preview</span>
      </ProjectLink>
      <div className="flex flex-col gap-3.5 px-3 pt-4 pb-3">
        <p className="text-[15px] leading-[22px] text-pretty text-muted">
          <span className="font-medium text-foreground">Private B2B SaaS for education.</span> Connecting school operations, teaching and learning with dedicated experiences for teachers, students and families.
        </p>
        <div className="flex flex-wrap gap-1.5 text-xs text-muted">
          {["School operations", "Teacher & family apps", "Learning & resources"].map((label) => (
            <span key={label} className="rounded-full border border-line px-2.5 py-1.5">{label}</span>
          ))}
        </div>
        <p className="text-[13px] leading-5 text-muted"><span className="font-medium text-foreground">In development:</span> online courses, education resources and student portfolios are part of the longer-term vision.</p>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-medium text-muted">B2B SaaS · Private product</span>
          <ProjectLink project={project} className="inline-flex min-h-11 items-center gap-1 text-sm font-medium hover:underline">
            Project details <ArrowUpRight aria-hidden className="size-4" />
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
  const rahl = highlights.find((project) => project.id === "school-os");
  const others = highlights.filter((project) => project !== grid && project !== rahl);

  return (
    <>
      <section id="highlights" className="flex scroll-mt-8 flex-col gap-4" aria-labelledby="projects-title">
        <SectionTitle><span id="projects-title">Projects</span></SectionTitle>
        {grid && <FeaturedGrid project={grid} />}
        {rahl && <FeaturedRahl project={rahl} />}
        <h3 className="mt-3 text-sm font-medium text-muted">Open-source projects</h3>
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
