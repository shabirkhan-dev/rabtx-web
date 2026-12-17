import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { experiments } from "@/data/lab";
import { CompactPreview } from "./compact-preview";

export function CompactLabList() {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4">
      {experiments.map((e) => (
        <li key={e.slug} className="min-w-0">
          <Link
            href={`/lab/${e.slug}`}
            className="group block overflow-hidden rounded-[18px] border border-line bg-inset transition-colors hover-capable:hover:border-faint/50"
          >
            <CompactPreview slug={e.slug} />
            <div className="flex items-center justify-between gap-1 px-3 pt-1 pb-3 text-sm font-medium tracking-tight sm:px-4 sm:pb-4 sm:text-base">
              {e.name}
              <ArrowUpRight aria-hidden className="size-4 shrink-0 text-muted motion-safe:transition-transform hover-capable:motion-safe:group-hover:translate-x-0.5 hover-capable:motion-safe:group-hover:-translate-y-0.5" />
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
