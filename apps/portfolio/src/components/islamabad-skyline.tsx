"use client";

import Image from "next/image";
import { Moon, Sun } from "lucide-react";
import { useState } from "react";

/** The rooftop follows the site theme until the visitor flips the scene. */
export function IslamabadSkyline() {
  const [flipped, setFlipped] = useState(false);
  const [hearts, setHearts] = useState(0);

  return (
    <div
      className="relative isolate mt-6 aspect-[18/7] w-full overflow-hidden rounded-[18px] bg-surface ring-1 ring-foreground/10"
      role="group"
      aria-label="A rooftop in Islamabad overlooking Faisal Mosque and the Margalla Hills"
    >
      <button
        type="button"
        onClick={() => setFlipped(!flipped)}
        aria-label="Switch the Islamabad illustration between day and night"
        className="group absolute inset-0 cursor-pointer rounded-[inherit] focus-visible:outline-offset-[-3px] focus-visible:outline-white"
      >
        <Image src="/islamabad/day.webp" alt="" width={1440} height={560} className="block w-full" />
        <span className={`absolute inset-0 motion-safe:transition-opacity motion-safe:duration-700 ${flipped ? "dark:opacity-0" : "opacity-0 dark:opacity-100"}`}>
          <Image src="/islamabad/night.webp" alt="" width={1440} height={560} className="block w-full" />
          <span aria-hidden className="rooftop-star absolute top-[5%] left-[64%] h-px w-[9%] -rotate-[18deg] bg-linear-to-r from-white to-transparent opacity-0" />
        </span>
        <span className="absolute top-0.5 right-0.5 grid size-11 place-items-center sm:top-2 sm:right-2">
          <span className="grid size-8 place-items-center rounded-full border border-white/25 bg-black/40 text-white backdrop-blur-md transition-colors group-hover:bg-black/65 sm:size-9">
            <Moon aria-hidden className={flipped ? "hidden size-4 dark:block" : "size-4 dark:hidden"} />
            <Sun aria-hidden className={flipped ? "size-4 dark:hidden" : "hidden size-4 dark:block"} />
          </span>
        </span>
      </button>
      <button
        type="button"
        aria-label="Pet the rooftop cat"
        onClick={() => setHearts((count) => count + 1)}
        className="absolute top-[43%] left-[67%] h-[41%] min-h-11 w-[12%] min-w-11 -translate-x-1/2 cursor-pointer rounded-full focus-visible:outline-white"
      >
        {hearts > 0 && (
          <svg
            key={hearts}
            aria-hidden
            className="rooftop-heart pointer-events-none absolute bottom-full left-1/2 size-5 -translate-x-1/2 opacity-0 sm:size-7"
            viewBox="0 0 13 12"
          >
            <path fill="#ff5579" stroke="#451935" strokeWidth=".8" d="M1 2H2V1H5V2H6V3H7V2H8V1H11V2H12V6H11V7H10V8H9V9H8V10H7V11H6V10H5V9H4V8H3V7H2V6H1Z" />
            <path fill="white" d="M3 3h2v1H4v1H3Z" />
          </svg>
        )}
      </button>
    </div>
  );
}
