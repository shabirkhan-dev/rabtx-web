"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ArrowUpRight } from "lucide-react";
import { ProjectMark } from "@/components/project-mark";
import { highlights, type Highlight } from "@/data/profile";
import { SectionTitle } from "@/components/page-column";
import { ProjectDialog } from "@/components/project-dialog";

const building = highlights.filter((project) => project.focus);

export function Highlights() {
  const [selected, setSelected] = useState(0);
  const current = building[selected];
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
      <section aria-label="Building now" className="mt-2 flex items-center justify-between gap-2 sm:justify-start sm:gap-10">
        <div className="min-w-0 sm:w-52">
          <h2 className="text-[13px] font-medium text-muted">Building now</h2>
          <button
            type="button"
            id="current-project"
            className="mt-1 block w-full cursor-pointer rounded-lg text-left"
            aria-haspopup="dialog"
            onClick={() => show(current)}
          >
            <span aria-live="polite" aria-atomic="true">
              <span key={current.id} className="current-project block">
                <span className="flex items-center gap-1.5 text-lg font-semibold leading-6 tracking-tight">
                  {current.name}
                  <ArrowUpRight aria-hidden className="size-4 text-muted" />
                </span>
                <span className="block text-xs leading-5 tracking-tight text-muted min-[350px]:text-[13px] min-[390px]:text-sm min-[390px]:tracking-normal">
                  {current.focus}
                </span>
              </span>
            </span>
          </button>
        </div>
        <div role="group" aria-label="Select current project" className="relative flex shrink-0 rounded-full bg-surface p-1 ring-1 ring-line/70">
          <span
            aria-hidden
            className="absolute inset-y-1 left-1 w-11 rounded-full bg-background shadow-[0_1px_4px_#0002] ring-1 ring-line/50 motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-[cubic-bezier(.2,.8,.2,1)] min-[390px]:w-12 dark:bg-chip"
            style={{ transform: `translateX(${selected * 100}%)` }}
          />
          {building.map((project, index) => (
            <button
              key={project.id}
              type="button"
              aria-label={project.name}
              aria-controls="current-project"
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
              className="relative grid size-11 cursor-pointer place-items-center rounded-full opacity-75 motion-safe:transition-opacity hover-capable:hover:opacity-100 aria-pressed:opacity-100 min-[390px]:size-12"
            >
              <ProjectMark id={project.id} compact />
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
