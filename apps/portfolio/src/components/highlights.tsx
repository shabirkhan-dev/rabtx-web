"use client";

import { useRef, useState } from "react";
import {
  ArrowUpRight, Blocks, BookOpen, GraduationCap, LayoutGrid, Orbit, ScanText,
} from "lucide-react";
import { highlights, type Highlight } from "@/data/profile";
import { SectionTitle } from "@/components/page-column";
import { ProjectDialog } from "@/components/project-dialog";

const marks = {
  grid: { Icon: LayoutGrid, color: "bg-emerald-200 text-emerald-950" },
  synone: { Icon: Orbit, color: "bg-sky-200 text-sky-950" },
  studia: { Icon: BookOpen, color: "bg-amber-200 text-amber-950" },
  synapse: { Icon: ScanText, color: "bg-violet-200 text-violet-950" },
  starter: { Icon: Blocks, color: "bg-rose-200 text-rose-950" },
  "school-os": { Icon: GraduationCap, color: "bg-orange-200 text-orange-950" },
};

function ProjectMark({ id }: { id: Highlight["id"] }) {
  const { Icon, color } = marks[id];
  return (
    <span className={`grid size-5 min-[350px]:size-6 shrink-0 place-items-center rounded-[7px] ${color}`} aria-hidden>
      <Icon className="size-4" />
    </span>
  );
}

export function Highlights() {
  const [open, setOpen] = useState<Highlight | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  function show(project: Highlight) {
    setOpen(project);
    dialogRef.current?.showModal();
  }

  return (
    <>
      <section aria-label="Building now" className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <h2 className="font-mono text-xs tracking-wide text-muted">Building now</h2>
        <div className="flex flex-wrap gap-1.5 min-[360px]:gap-2">
          {highlights.filter((project) => project.building).map((project) => (
            <button
              type="button"
              key={project.id}
              aria-haspopup="dialog"
              onClick={() => show(project)}
              className="inline-flex min-h-10 cursor-pointer items-center gap-1 min-[350px]:gap-1.5 rounded-xl border border-line bg-inset pr-2 pl-1.5 text-xs min-[350px]:text-[13px] font-medium transition-colors hover-capable:hover:bg-raised min-[375px]:pr-3 sm:text-sm"
            >
              <ProjectMark id={project.id} />
              {project.name}
            </button>
          ))}
        </div>
      </section>
      <section id="highlights" className="mt-7 scroll-mt-16" aria-labelledby="projects-title">
        <div className="mb-5 flex items-center gap-4">
          <SectionTitle><span id="projects-title">Projects</span></SectionTitle>
          <span className="dotted-t h-0.5 flex-1" aria-hidden />
          <span className="font-mono text-xs text-muted">{String(highlights.length).padStart(2, "0")}</span>
        </div>
        <div className="grid grid-cols-1 gap-4 min-[560px]:grid-cols-2">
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
              <span className="px-2 pt-2 pb-2.5 text-sm leading-5 text-pretty text-muted">
                {project.preview}
              </span>
            </button>
          ))}
        </div>
      </section>
      <ProjectDialog ref={dialogRef} project={open} />
    </>
  );
}
