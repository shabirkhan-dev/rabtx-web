"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Briefcase01Icon,
  Layers01Icon,
  Home03Icon,
  SentIcon,
  QuillWrite02Icon,
  Folder01Icon,
  TestTube01Icon,
} from "@hugeicons/core-free-icons";
import { links } from "@/data/profile";

const sections = [
  { id: "home", label: "Home", icon: Home03Icon },
  { id: "highlights", label: "Projects", icon: Folder01Icon },
  { id: "work", label: "Experience", icon: Briefcase01Icon },
  { id: "lab", label: "Lab", icon: TestTube01Icon },
  { id: "skills", label: "Skills", icon: Layers01Icon },
  { id: "writing", label: "Writing", icon: QuillWrite02Icon },
];

function Hint({ children, visible = false, end = false }: { children: string; visible?: boolean; end?: boolean }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute bottom-[calc(100%+14px)] left-1/2 -translate-x-1/2 ${end ? "max-[380px]:-ml-2" : ""} rounded-full bg-foreground px-2 py-1.5 text-xs font-medium whitespace-nowrap text-background shadow-sm motion-safe:transition-all group-focus-visible:translate-y-0 group-focus-visible:opacity-100 hover-capable:group-hover:translate-y-0 hover-capable:group-hover:opacity-100 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
      }`}
    >
      {children}
    </span>
  );
}

export function BottomBar() {
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState(0);
  const [preview, setPreview] = useState<number | null>(null);
  const pointer = useRef<{ id: number; start: number; index: number | null } | null>(null);
  const selected = preview === null ? active : Math.round(preview);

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
    const position = ((event.clientX - left) / width) * sections.length - 0.5;
    const clamped = Math.max(0, Math.min(sections.length - 1, position));
    drag.index = Math.round(clamped);
    setPreview(clamped);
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

    let lastY = window.scrollY;

    function update() {
      const line = Math.min(210, window.innerHeight * 0.32);
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      // Ignore small reversals from touch momentum. Keep navigation reachable at both ends.
      const y = Math.max(0, window.scrollY);
      if (y < 40 || atEnd || Math.abs(y - lastY) >= 12) {
        setHidden(y >= 40 && !atEnd && y > lastY);
        lastY = y;
      }
      let index = targets.length - 1;
      // A short final section may never reach the reading line.
      if (!atEnd) {
        while (index > 0 && (targets[index]?.getBoundingClientRect().top ?? Infinity) > line) index--;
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
      className={`pointer-events-none fixed inset-x-0 bottom-[max(12px,env(safe-area-inset-bottom))] z-40 flex items-center justify-center gap-2 motion-safe:transition-transform motion-safe:duration-200 has-focus-visible:translate-y-0 ${
        hidden ? "translate-y-[calc(100%+32px+env(safe-area-inset-bottom))]" : ""
      }`}
    >
      <div className="section-dock pointer-events-auto rounded-full p-0.5 sm:p-1">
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
            className={`absolute inset-y-0 grid place-items-center motion-safe:transition-transform motion-safe:ease-[cubic-bezier(.23,1,.32,1)] ${
              preview === null ? "motion-safe:duration-300" : "motion-safe:duration-75"
            }`}
            style={{
              width: `${100 / sections.length}%`,
              transform: `translateX(${(preview ?? active) * 100}%)`,
            }}
          >
            <span className="dock-lens size-[38px] rounded-full sm:size-10" />
          </span>
          {sections.map(({ id, label, icon }, i) => (
            <Link
              key={id}
              prefetch={false}
              onClick={(event) => {
                // Resolve all section heights before Next scrolls to the anchor.
                event.currentTarget.closest("main")?.setAttribute("data-section-jump", "");
              }}
              href={`#${id}`}
              aria-label={label}
              draggable={false}
              aria-current={active === i ? "location" : undefined}
              className={`group relative grid h-11 w-[clamp(40px,12.45vw,48px)] place-items-center rounded-full transition-colors ${
                selected === i ? "text-[#31250d]" : "text-muted hover-capable:hover:text-foreground"
              }`}
            >
              <HugeiconsIcon
                icon={icon}
                aria-hidden
                size={20}
                strokeWidth={selected === i ? 2 : 1.8}
                className={`motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-active:scale-90 hover-capable:motion-safe:group-hover:-translate-y-0.5 ${
                  selected === i ? "motion-safe:scale-105" : ""
                }`}
              />
              <Hint visible={preview !== null && selected === i}>{label}</Hint>
            </Link>
          ))}
        </div>
      </div>
      <a
        href={links.email}
        aria-label="Email me"
        className="group pointer-events-auto relative grid size-[50px] place-items-center rounded-full border border-black/5 bg-foreground text-background shadow-[0_5px_16px_#0003] motion-safe:transition-transform motion-safe:active:scale-95 hover-capable:motion-safe:hover:-translate-y-0.5 sm:size-[54px]"
      >
        <HugeiconsIcon
          icon={SentIcon}
          size={22}
          strokeWidth={1.9}
          aria-hidden
          className="motion-safe:transition-transform hover-capable:motion-safe:group-hover:translate-x-0.5 hover-capable:motion-safe:group-hover:-translate-y-0.5"
        />
        <Hint end>Email me</Hint>
      </a>
    </nav>
  );
}
