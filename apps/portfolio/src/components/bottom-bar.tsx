"use client";

import { useEffect, useState } from "react";
import { BriefcaseBusiness, Feather, FlaskConical, Layers3, LayoutGrid, Mail } from "lucide-react";
import { links } from "@/data/profile";

const sections = [
  { id: "highlights", label: "Projects", Icon: LayoutGrid },
  { id: "work", label: "Work", Icon: BriefcaseBusiness },
  { id: "lab", label: "Lab", Icon: FlaskConical },
  { id: "skills", label: "Skills", Icon: Layers3 },
  { id: "writing", label: "Writing", Icon: Feather },
];

const tab =
  "flex h-12 min-w-0 flex-col items-center justify-center gap-1 rounded-[13px] text-[10px] leading-3 font-medium transition-colors min-[360px]:text-[11px] sm:h-11 sm:flex-row sm:gap-2 sm:text-[13px]";

export function BottomBar() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const targets = sections
      .map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
      .reverse();

    function update() {
      // Keep the current section selected through the gap before the next heading.
      const line = Math.min(210, window.innerHeight * 0.32);
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = atEnd ? targets[0] : targets.find((el) => el.getBoundingClientRect().top <= line);
      setActive(current?.id ?? "");
    }

    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <nav
      aria-label="Sections"
      className="fixed bottom-[max(12px,env(safe-area-inset-bottom))] left-1/2 z-40 grid w-[calc(100%-20px)] max-w-[420px] -translate-x-1/2 auto-cols-fr grid-flow-col gap-0.5 rounded-[19px] border border-line bg-background/95 p-1 shadow-[0_4px_24px_#0002,0_1px_4px_#0001] backdrop-blur-lg sm:max-w-[590px] sm:gap-1 sm:p-1.5 dark:border-white/12 dark:bg-surface/95 dark:shadow-[0_6px_24px_#0006]"
    >
      {sections.map(({ id, label, Icon }) => {
        const selected = active === id;
        return (
          <a
            key={id}
            href={`#${id}`}
            aria-current={selected ? "location" : undefined}
            className={`${tab} ${selected
              ? "bg-amber-100 text-amber-950 dark:bg-amber-300/15 dark:text-amber-200"
              : "text-muted hover-capable:hover:bg-raised hover-capable:hover:text-foreground"}`}
          >
            <Icon aria-hidden className="size-[18px]" strokeWidth={selected ? 2.2 : 1.75} />
            {label}
          </a>
        );
      })}
      <a href={links.email} className={`${tab} bg-foreground text-background hover-capable:hover:opacity-85`}>
        <Mail aria-hidden className="size-[18px]" strokeWidth={1.8} />
        Email
      </a>
    </nav>
  );
}
