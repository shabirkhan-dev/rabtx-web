"use client";

import { Flame } from "lucide-react";
import { BotAvatar } from "@/components/lab/bot-avatars/bot-avatar";
import { BurnDelete } from "@/components/lab/burn-delete/burn-delete";
import { HALF } from "@/components/lab/effort-slider/brain";
import { EffortSlider } from "@/components/lab/effort-slider/effort-slider";
import { FolderPreview } from "@/components/lab/remix/folder-preview";

/**
 * The live thumbnail each experiment shows on its card. Decorative and inert: the card is a link,
 * so nothing inside it takes focus or a press, and the card names the experiment.
 */
export function LabPreview({ slug, compact = false }: { slug: string; compact?: boolean }) {
  if (compact && slug === "burn-delete") {
    return (
      <div aria-hidden className="relative grid size-16 place-items-center rounded-full bg-linear-to-br from-amber-300 via-orange-500 to-rose-600 shadow-[0_8px_28px_#f45b2840,inset_0_1px_3px_#fff9] sm:size-20">
        <Flame className="size-9 fill-amber-100 text-amber-100 sm:size-11" strokeWidth={1.4} />
        <Flame className="absolute top-1/2 size-3.5 fill-orange-500 text-orange-500 sm:size-4" />
      </div>
    );
  }
  if (slug === "bot-avatars") {
    return (
      <div className={compact ? "flex items-end -space-x-1.5 sm:gap-3" : "flex items-end gap-5 pt-4"} aria-hidden="true">
        <BotAvatar type="clover" size={compact ? 46 : 56} seed={3} interactive={false} />
        <BotAvatar type="flower" size={compact ? 46 : 56} seed={4} state="working" interactive={false} />
        <BotAvatar type="ghost" size={compact ? 46 : 56} seed={5} state="sleeping" interactive={false} />
      </div>
    );
  }
  if (slug === "effort-slider") {
    if (compact) {
      return (
        <div aria-hidden className="relative flex h-6 w-3/4 max-w-48 items-center justify-between rounded-lg bg-foreground/10 px-2 sm:h-8">
          <div className="absolute inset-y-0 left-0 w-3/5 rounded-l-lg bg-linear-to-r from-pink-400/20 to-violet-500" />
          {[0, 1, 2, 3, 4, 5].map((stop) => (
            <span key={stop} className="relative h-1.5 w-0.5 rounded-full bg-foreground/30" />
          ))}
          <svg viewBox="-12 -12 24 24" className="absolute left-3/5 size-10 -translate-x-1/2 fill-pink-300 stroke-[#3c1737] drop-shadow-md sm:size-12" strokeWidth="1" strokeLinejoin="round">
            <path d={HALF} />
            <path d={HALF} transform="scale(-1 1)" />
          </svg>
        </div>
      );
    }
    return (
      <div className="pointer-events-none h-full w-full" aria-hidden="true" inert>
        {/* The stage's own frame is dropped: the card around it is the frame. */}
        <EffortSlider
          help=""
          className="h-full! min-h-0! rounded-none! bg-transparent! shadow-none! [aspect-ratio:auto]!"
        />
      </div>
    );
  }
  if (slug === "file-library") return <FolderPreview compact={compact} />;
  if (slug === "burn-delete") {
    return (
      <div className="pointer-events-none h-full w-full" aria-hidden="true" inert>
        <BurnDelete className="h-full! min-h-0! rounded-none! shadow-none! [aspect-ratio:auto]!" />
      </div>
    );
  }
  return null;
}
