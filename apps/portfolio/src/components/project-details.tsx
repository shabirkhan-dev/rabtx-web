import Link from "next/link";
import { ArrowRight, ArrowUpRight, Globe } from "lucide-react";
import { Github } from "@/components/brand-icons";
import type { Highlight } from "@/data/profile";
import { GridDemo } from "@/components/grid-demo";
import { ScreenshotCarousel } from "@/components/screenshot-carousel";

const pill =
  "flex items-center justify-center gap-1.5 rounded-full px-2 py-3 sm:px-4 text-sm leading-5 font-medium tracking-[-0.0064em] transition-opacity hover-capable:hover:opacity-85 max-md:grow";

export function ProjectActions({ project, compact = false }: { project: Highlight; compact?: boolean }) {
  const arrow = compact ? "hidden size-4 min-[480px]:block" : "size-4";
  return (
    <div className="flex flex-wrap gap-2">
      {project.live ? (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className={`${pill} bg-foreground text-background`}
        >
          <Globe className="size-4" strokeWidth={1.5} />
          {compact ? "Live site" : "Open live site"}
          <ArrowUpRight className={arrow} strokeWidth={1.5} />
        </a>
      ) : null}
      {project.github ? (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className={`${pill} ${project.live ? "border border-line text-foreground" : "bg-foreground text-background"}`}
        >
          <Github className="size-4" strokeWidth={1.5} />
          {project.live ? "Source" : "View on GitHub"}
          <ArrowUpRight className={arrow} strokeWidth={1.5} />
        </a>
      ) : null}
    </div>
  );
}

export function ProjectDetails({ project }: { project: Highlight }) {
  return (
    <>
      {project.id === "grid" && <GridDemo />}
      <ScreenshotCarousel
        key={project.id}
        images={[project.image, ...(project.screens ?? [])]}
        alt={project.name}
      />
      <div className="flex w-full flex-col gap-4 px-3 pt-2 md:px-4 md:pt-4 md:pb-4">
        <p className="text-lg leading-6 font-medium tracking-tight">{project.label}</p>

        <div className="flex flex-col gap-3 text-base leading-6 tracking-[-0.0064em] text-muted">
          {project.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {project.writeup ? (
            <Link
              href={project.writeup.url}
              className="w-fit text-sm font-medium text-foreground underline underline-offset-4"
            >
              {project.writeup.title}
              <ArrowRight className="ml-1 inline size-4" aria-hidden="true" />
            </Link>
          ) : null}
        </div>

        <dl className="flex flex-col text-sm leading-5 tracking-[-0.0064em]">
          {project.facts.map(([label, value]) => (
            <div
              key={label}
              className="flex gap-4 py-2"
            >
              <dt className="w-[72px] shrink-0 text-muted md:w-24">{label}</dt>
              <dd className="text-foreground">{value}</dd>
            </div>
          ))}
        </dl>

        <ProjectActions project={project} />
        {project.archiveSource && (
          <p className="border-t border-line pt-3 text-xs leading-5 text-muted">
            Earlier work: <a href={project.archiveSource} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">original Grid V1 public archive</a>. Current source is private; <a href="mailto:shabirkhan.dev@gmail.com?subject=Grid%20source%20evaluation" className="underline underline-offset-2">contact me for evaluation access</a>.
          </p>
        )}
      </div>
    </>
  );
}
