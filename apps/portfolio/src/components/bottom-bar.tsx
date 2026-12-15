"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Briefcase01Icon,
  Layers01Icon,
  Mail01Icon,
  QuillWrite02Icon,
  StarsIcon,
  TestTube01Icon,
} from "@hugeicons/core-free-icons";
import { links } from "@/data/profile";

const sections = [
  { id: "highlights", label: "Projects", icon: StarsIcon },
  { id: "work", label: "Experience", icon: Briefcase01Icon },
  { id: "lab", label: "Lab", icon: TestTube01Icon },
  { id: "skills", label: "Skills", icon: Layers01Icon },
  { id: "writing", label: "Writing", icon: QuillWrite02Icon },
];

const glass =
  "pointer-events-auto rounded-full border border-black/10 bg-background/85 bg-linear-to-b from-white/10 to-transparent shadow-[0_6px_24px_#0001,0_2px_5px_#0001,inset_0_1px_0_#fff] backdrop-blur-xl backdrop-saturate-150 dark:border-white/10 dark:from-white/5 dark:bg-[#191918]/85 dark:shadow-[0_8px_28px_#0005,inset_0_1px_0_#ffffff12]";

function Hint({ children, visible = false }: { children: string; visible?: boolean }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute bottom-[calc(100%+14px)] left-1/2 -translate-x-1/2 rounded-lg bg-foreground px-2.5 py-1.5 text-xs font-medium whitespace-nowrap text-background shadow-sm motion-safe:transition-all group-focus-visible:translate-y-0 group-focus-visible:opacity-100 hover-capable:group-hover:translate-y-0 hover-capable:group-hover:opacity-100 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
      }`}
    >
      {children}
    </span>
  );
}

export function BottomBar() {
  const [active, setActive] = useState(-1);
  const [preview, setPreview] = useState<number | null>(null);
  const pointer = useRef<{ id: number; start: number; index: number | null } | null>(null);
  const selected = preview ?? active;

  function track(event: PointerEvent<HTMLDivElement>) {
    const drag = pointer.current;
    if (!drag || event.pointerId !== drag.id) return;
    if (!(event.buttons & 1)) {
      pointer.current = null;
      setPreview(null);
      return;
    }
    if (drag.index === null && Math.abs(event.clientX - drag.start) < 8) return;
    const bar = event.currentTarget;
    // Capture horizontal drags on the bar so a release won't also click the starting link.
    if (drag.index === null) bar.setPointerCapture(event.pointerId);
    const { left, width } = bar.getBoundingClientRect();
    const index = Math.floor(((event.clientX - left) / width) * sections.length);
    drag.index = Math.min(sections.length - 1, Math.max(0, index));
    setPreview(drag.index);
  }

  function release(event: PointerEvent<HTMLDivElement>) {
    const drag = pointer.current;
    if (!drag || event.pointerId !== drag.id) return;
    pointer.current = null;
    setPreview(null);
    if (event.type === "pointerup" && drag.index !== null) {
      const { top, bottom } = event.currentTarget.getBoundingClientRect();
      if (event.clientY >= top - 24 && event.clientY <= bottom + 24) {
        event.currentTarget.querySelectorAll("a")[drag.index]?.click();
      }
    }
  }

  useEffect(() => {
    const targets = sections.map(({ id }) => document.getElementById(id));

    function update() {
      const line = Math.min(210, window.innerHeight * 0.32);
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      let index = targets.length - 1;
      // A short final section may never reach the reading line.
      if (!atEnd) {
        while (index >= 0 && (targets[index]?.getBoundingClientRect().top ?? Infinity) > line) index--;
      }
      setActive(index);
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
      className="pointer-events-none fixed inset-x-0 bottom-[max(16px,env(safe-area-inset-bottom))] z-40 flex items-center justify-center gap-3 min-[360px]:gap-4"
    >
      <div className={`${glass} p-1.5`}>
        <div
          className="relative flex touch-pan-y select-none"
          onPointerDown={(event) => {
            if (event.isPrimary && event.button === 0) {
              pointer.current = { id: event.pointerId, start: event.clientX, index: null };
            }
          }}
          onPointerMove={track}
          onPointerUp={release}
          onPointerCancel={release}
        >
          <span
            aria-hidden
            className={`absolute inset-y-0 left-0 rounded-full bg-white shadow-[0_2px_6px_#0002,inset_0_0_0_1px_#0000000a] motion-safe:transition-[transform,opacity] motion-safe:ease-[cubic-bezier(.2,.9,.3,1.18)] dark:bg-white/15 dark:shadow-[inset_0_1px_1px_#ffffff30,0_2px_6px_#0004] ${
              preview === null ? "motion-safe:duration-300" : "motion-safe:duration-100"
            }`}
            style={{
              width: `${100 / sections.length}%`,
              transform: `translateX(${Math.max(0, selected) * 100}%)`,
              opacity: selected < 0 ? 0 : 1,
            }}
          />
          {sections.map(({ id, label, icon }, i) => (
            <a
              key={id}
              href={`#${id}`}
              aria-label={label}
              draggable={false}
              aria-current={active === i ? "location" : undefined}
              className={`group relative grid h-11 w-[clamp(44px,13vw,54px)] place-items-center rounded-full transition-colors hover-capable:hover:text-foreground sm:h-12 sm:w-14 ${
                selected === i ? "text-foreground" : "text-muted"
              }`}
            >
              <HugeiconsIcon
                icon={icon}
                aria-hidden
                size={21}
                strokeWidth={selected === i ? 2 : 1.7}
                className={`motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-active:scale-90 hover-capable:motion-safe:group-hover:-translate-y-0.5 ${
                  selected === i ? "motion-safe:scale-110" : ""
                }`}
              />
              <Hint visible={preview === i}>{label}</Hint>
            </a>
          ))}
        </div>
      </div>
      <a
        href={links.email}
        aria-label="Email me"
        className={`${glass} group relative grid size-[58px] place-items-center text-foreground motion-safe:transition-transform motion-safe:active:scale-95 hover-capable:motion-safe:hover:-translate-y-0.5 sm:size-[62px]`}
      >
        <HugeiconsIcon icon={Mail01Icon} size={22} strokeWidth={1.8} aria-hidden />
        <span aria-hidden className="absolute top-2.5 right-2.5 size-1.5 rounded-full bg-new ring-2 ring-background" />
        <Hint>Email me</Hint>
      </a>
    </nav>
  );
}
