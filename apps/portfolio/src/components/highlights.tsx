"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { ProjectMark } from "@/components/project-mark";
import { highlights, type Highlight } from "@/data/profile";
import { SectionTitle } from "@/components/page-column";
import { ProjectDialog } from "@/components/project-dialog";

export function Highlights() {
  const [open, setOpen] = useState<Highlight | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  function show(project: Highlight) {
    // Mount the right content before the browser moves focus into the dialog.
    flushSync(() => setOpen(project));
    const dialog = dialogRef.current;
    if (dialog) {
      dialog.showModal();
      dialog.scrollTop = 0;
    }
  }

  return (
    <>
      <section aria-label="Building now" className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <h2 className="flex items-center gap-1.5 text-sm font-medium">
          <Sparkles aria-hidden className="size-4 fill-amber-300 text-amber-600 dark:text-amber-300" strokeWidth={1.6} />
          Building now
        </h2>
        <div className="flex w-full flex-wrap gap-1.5 min-[360px]:gap-2 sm:w-auto">
          {highlights.filter((project) => project.building).map((project) => (
            <button
              type="button"
              key={project.id}
              aria-haspopup="dialog"
              onClick={() => show(project)}
              data-project={project.id}
              className="building-pill relative inline-flex min-h-11 grow cursor-pointer items-center justify-center gap-1.5 overflow-hidden rounded-full border px-1.5 text-xs font-medium min-[350px]:min-h-12 min-[350px]:px-2 min-[350px]:text-[13px] min-[390px]:gap-2 min-[390px]:text-sm sm:grow-0 sm:px-4"
            >
              <span className="building-logo inline-flex">
                <ProjectMark id={project.id} compact />
              </span>
              {project.name}
            </button>
          ))}
        </div>
      </section>
      <section id="highlights" className="mt-5 scroll-mt-8" aria-labelledby="projects-title">
        <SectionTitle><span id="projects-title">Projects</span></SectionTitle>
        <div className="mt-4 grid grid-cols-1 gap-4 min-[560px]:grid-cols-2">
          {highlights.map((project, i) => (
            <button
              type="button"
              key={project.id}
              aria-haspopup="dialog"
              onClick={() => show(project)}
              className="group flex min-w-0 cursor-pointer flex-col rounded-[18px] border border-line bg-inset p-1.5 text-left transition-colors hover-capable:hover:border-faint/50 hover-capable:hover:bg-surface"
            >
              {/* The preview and full image share a 16:10 frame. Keep all four edges in view. */}
              {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized static asset */}
              <img
                src={project.image.replace("/projects/", "/projects/cards/")}
                alt=""
                width={800}
                height={500}
                loading={i < 2 ? "eager" : "lazy"}
                className="aspect-[16/10] w-full rounded-xl bg-surface object-contain"
              />
              <span className="flex w-full items-center gap-2 px-2 pt-3">
                <ProjectMark id={project.id} />
                <span className="flex-1 font-medium tracking-tight">{project.name}</span>
                <span className="font-mono text-[11px] text-muted">{project.year}</span>
                <ArrowUpRight
                  aria-hidden
                  className="size-4 text-muted motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                />
              </span>
              <span className="px-2 pt-2 pb-2.5 text-[15px] leading-[22px] text-pretty text-muted">
                {project.preview}
              </span>
            </button>
          ))}
        </div>
      </section>
      <ProjectDialog ref={dialogRef} project={open} onClose={() => setOpen(null)} />
    </>
  );
}
