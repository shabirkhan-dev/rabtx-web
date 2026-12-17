"use client";

import { useLayoutEffect, useRef } from "react";
import { X } from "lucide-react";
import type { Highlight } from "@/data/profile";
import { ProjectMark } from "@/components/project-mark";
import { ProjectDetails } from "@/components/project-details";

export function ProjectDialog({ project }: { project: Highlight }) {
  const ref = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    // Close on Back as well, so the browser returns focus to the card.
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="project-title"
      onClose={(event) => {
        if (event.currentTarget.isConnected && !event.currentTarget.open) window.history.back();
      }}
      onClick={(event) => {
        // A click on the backdrop lands on the dialog element itself.
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className="m-0 mt-auto max-h-[92dvh] w-full max-w-none overflow-y-auto overscroll-contain scroll-pt-16 rounded-t-[20px] border border-b-0 border-line bg-surface px-2 pb-[max(16px,env(safe-area-inset-bottom))] text-foreground backdrop:bg-black/70 md:m-auto md:max-h-[calc(100dvh-48px)] md:w-[560px] md:rounded-[20px] md:border-b md:pb-0"
    >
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
        <ProjectDetails project={project} />
      </div>
    </dialog>
  );
}
