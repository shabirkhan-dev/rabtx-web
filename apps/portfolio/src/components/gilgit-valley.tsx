"use client";

import Image from "next/image";
import { ArrowUpRight, Moon, Sun } from "lucide-react";
import { useState } from "react";
import { links } from "@/data/profile";

export function GilgitValley() {
  const [flipped, setFlipped] = useState(false);

  return (
    <figure className="relative isolate mt-6 overflow-hidden rounded-[18px] bg-surface ring-1 ring-line">
      <div className="relative aspect-[18/7] overflow-hidden">
        <Image
          src="/gilgit/day.webp"
          alt="A markhor above the Gilgit River, with a suspension bridge and snow-covered peaks in the distance"
          width={1440}
          height={560}
          className="block w-full"
        />
        <div className={`absolute inset-0 motion-safe:transition-opacity motion-safe:duration-700 ${flipped ? "dark:opacity-0" : "opacity-0 dark:opacity-100"}`}>
          <Image src="/gilgit/night.webp" alt="" width={1440} height={560} className="block w-full" />
          <span aria-hidden className="rooftop-star absolute top-[5%] left-1/2 h-px w-[9%] -rotate-[18deg] bg-linear-to-r from-white to-transparent opacity-0" />
        </div>
        <button
          type="button"
          onClick={() => setFlipped(!flipped)}
          aria-label="Switch the Gilgit illustration between day and night"
          className="group absolute top-0.5 right-0.5 z-10 grid size-11 cursor-pointer place-items-center rounded-full focus-visible:outline-white sm:top-2 sm:right-2"
        >
          <span className="grid size-8 place-items-center rounded-full border border-white/25 bg-black/40 text-white backdrop-blur-md transition-colors group-hover:bg-black/65 sm:size-9">
            <Moon aria-hidden className={flipped ? "hidden size-4 dark:block" : "size-4 dark:hidden"} />
            <Sun aria-hidden className={flipped ? "size-4 dark:hidden" : "hidden size-4 dark:block"} />
          </span>
        </button>
      </div>
      <figcaption>
        <a
          href={links.markhor}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between gap-2 px-4 py-3 text-sm leading-5 after:absolute after:inset-0 focus-visible:outline-offset-[-3px] sm:px-5 sm:py-4"
        >
          <span>
            <span className="block font-medium sm:inline">Save the markhor.</span>{" "}
            <span className="text-muted">Say no to trophy hunting.</span>
          </span>
          <ArrowUpRight aria-hidden className="size-4 shrink-0 motion-safe:transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </figcaption>
    </figure>
  );
}
