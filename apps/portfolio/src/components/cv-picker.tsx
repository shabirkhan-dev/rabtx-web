"use client";

import { ArrowUpRight, ChevronDown, FileText, X } from "lucide-react";
import { useId, useRef } from "react";
import { links } from "@/data/profile";

const versions = [
  { role: "Senior Full-Stack Engineer", pages: "2 pages", href: links.cv },
  { role: "Senior Frontend Engineer", pages: "1 page", href: links.frontendCv },
];

export function CvPicker({ className, compact = false }: { className: string; compact?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label="Choose a CV"
        className={`cursor-pointer ${className}`}
        onClick={() => dialog.current?.showModal()}
      >
        <FileText className={compact ? "size-4" : "hidden size-4 min-[350px]:block"} aria-hidden />
        CV
        {!compact && <ChevronDown className="hidden size-3.5 sm:block" aria-hidden />}
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        className="m-auto mb-0 max-h-[88dvh] w-full max-w-md overflow-y-auto rounded-t-3xl border border-line bg-background text-foreground backdrop:bg-black/55 sm:mb-auto sm:rounded-3xl"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="p-4 pb-[max(24px,env(safe-area-inset-bottom))] sm:p-6">
          <div className="mb-3 flex items-center justify-between pl-1">
            <h2 id={titleId} className="text-lg font-semibold tracking-tight">Choose a CV</h2>
            <form method="dialog">
              <button aria-label="Close CV options" className="grid size-11 cursor-pointer place-items-center rounded-full bg-surface hover-capable:hover:bg-raised">
                <X className="size-5" aria-hidden />
              </button>
            </form>
          </div>
          <div className="grid gap-2">
            {versions.map(({ role, pages, href }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-line bg-inset p-3 transition-colors hover-capable:hover:bg-surface sm:p-4"
              >
                <FileText className="size-5 shrink-0 text-muted" aria-hidden />
                <span className="flex-1 text-sm font-medium sm:text-base">
                  {role}
                  <span className="mt-0.5 block text-xs font-normal text-muted">PDF · {pages}</span>
                </span>
                <ArrowUpRight className="size-4 shrink-0" aria-hidden />
                <span className="sr-only">Opens in a new tab</span>
              </a>
            ))}
          </div>
        </div>
      </dialog>
    </>
  );
}
