"use client";

import { useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { ChevronRight } from "lucide-react";

export function SkillDialog({
  titleId,
  trigger,
  children,
}: {
  titleId: string;
  trigger: ReactNode;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [mounted, setMounted] = useState(false);

  return (
    <li>
      <button
        type="button"
        aria-haspopup="dialog"
        className="group -mx-2 flex w-[calc(100%+1rem)] cursor-pointer items-center gap-3 rounded-2xl px-2 py-3 text-left transition-colors hover-capable:hover:bg-inset active:bg-surface min-[390px]:gap-4 sm:gap-5"
        onClick={() => {
          // The page already contains the artwork. Mount it once before focus moves
          // into the dialog so the initial HTML need not duplicate the hidden icons.
          if (!mounted) flushSync(() => setMounted(true));
          dialog.current?.showModal();
          dialog.current?.scrollTo(0, 0);
        }}
      >
        {trigger}
        <ChevronRight aria-hidden className="size-4 shrink-0 text-faint transition-colors group-focus-visible:text-foreground hover-capable:group-hover:text-foreground" />
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        className="m-auto mb-0 max-h-[88dvh] w-full max-w-[520px] overflow-y-auto overscroll-contain rounded-t-3xl border border-line bg-background text-foreground backdrop:bg-black/55 sm:mb-auto sm:rounded-3xl"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        {mounted && children}
      </dialog>
    </li>
  );
}
