"use client";

import type { Ref } from "react";
import { ArrowUpRight, Globe, X } from "lucide-react";
import { Github } from "@/components/brand-icons";
import type { Highlight } from "@/data/profile";
import { ProjectMark } from "@/components/project-mark";
import { ScreenshotCarousel } from "@/components/screenshot-carousel";

type Props = {
  ref: Ref<HTMLDialogElement>;
  project: Highlight | null;
  onClose: () => void;
};

const pill =
  "flex items-center justify-center gap-1.5 rounded-full px-2 py-3 sm:px-4 text-sm leading-5 font-medium tracking-[-0.0064em] transition-opacity hover-capable:hover:opacity-85 max-md:grow";

/**
 * The project details from the Figma "Project" frames: a centred dialog on desktop and a
 * bottom sheet on phones. Built on <dialog>, so Escape, focus and the backdrop come free.
 */
export function ProjectDialog({ ref, project, onClose }: Props) {
  return (
    <dialog
      ref={ref}
      aria-labelledby="project-title"
      onClose={onClose}
      onClick={(event) => {
        // A click on the backdrop lands on the dialog element itself.
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className="m-0 mt-auto max-h-[92dvh] w-full max-w-none overflow-y-auto overscroll-contain scroll-pt-16 rounded-t-[20px] border border-b-0 border-line bg-surface px-2 pb-[max(16px,env(safe-area-inset-bottom))] text-foreground backdrop:bg-black/70 md:m-auto md:max-h-[calc(100dvh-48px)] md:w-[560px] md:rounded-[20px] md:border-b md:pb-0"
    >
      {project ? (
        <div className="flex flex-col items-center gap-2 md:gap-0">
          <div className="sticky top-0 z-10 flex w-full items-center gap-2 bg-surface py-1.5 pl-2 md:pl-3">
            <ProjectMark id={project.id} />
            <h2 id="project-title" className="text-lg font-medium tracking-tight sm:text-xl">
              {project.name}
            </h2>
            {project.isNew && (
              <span className="rounded-full border border-current px-2 text-xs text-emerald-700 dark:text-new">
                New
              </span>
            )}
            <span className="ml-auto font-mono text-xs text-muted">{project.year}</span>
            <form method="dialog">
              <button
                type="submit"
                aria-label="Close"
                className="grid size-11 cursor-pointer place-items-center rounded-full text-foreground hover-capable:hover:bg-raised"
              >
                <X className="size-5" strokeWidth={1.75} />
              </button>
            </form>
          </div>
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
                <a
                  href={project.writeup.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-fit text-sm font-medium text-foreground underline underline-offset-4"
                >
                  {project.writeup.title}
                  <ArrowUpRight className="ml-1 inline size-4" aria-hidden="true" />
                </a>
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

            {project.live || project.github ? (
              <div className="flex flex-wrap gap-2">
                {project.live ? (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${pill} bg-foreground text-background`}
                  >
                    <Globe className="size-4" strokeWidth={1.5} />
                    Open live site
                    <ArrowUpRight className="size-4" strokeWidth={1.5} />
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
                    <ArrowUpRight className="size-4" strokeWidth={1.5} />
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
