"use client";

import { useState } from "react";
import { Play } from "lucide-react";

export function GridDemo() {
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <a className="block p-5 underline" href="/projects/grid-v2-demo.mp4">
        Download the Grid launch film
      </a>
    );
  }

  return playing ? (
    <video
      src="/projects/grid-v2-demo.mp4"
      poster="/projects/grid-v2-poster.webp"
      preload="metadata"
      aria-label="Grid demo showing task assignment, code review and mobile access"
      autoPlay
      muted
      controls
      playsInline
      onError={() => setFailed(true)}
      className="aspect-video w-full rounded-xl bg-black"
    >
      <track kind="captions" src="/projects/grid-v2-demo.vtt" srcLang="en" label="English" />
    </video>
  ) : (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className="group relative flex aspect-video w-full cursor-pointer items-end justify-start overflow-hidden rounded-xl bg-black p-3 sm:p-5"
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized static asset */}
      <img src="/projects/grid-v2-poster.webp" width={1600} height={900} fetchPriority="high" alt="" className="absolute inset-0 size-full object-cover object-top" />
      <span aria-hidden className="absolute inset-0 bg-linear-to-t from-black/75 via-transparent to-transparent" />
      <span className="relative flex items-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-medium text-black shadow-lg motion-safe:transition-transform hover-capable:group-hover:scale-105">
        <Play aria-hidden className="size-4 fill-current" /> Play Grid demo
        <span className="font-mono text-xs text-black/65">0:55</span>
      </span>
    </button>
  );
}
