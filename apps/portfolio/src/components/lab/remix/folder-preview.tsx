"use client";

import { useEffect, useState } from "react";
import { FolderArt } from "@/components/lab/file-library/folder-art";
import { FOLDERS, PEOPLE } from "@/components/lab/file-library/data";
import styles from "@/components/lab/file-library/file-library.module.css";

/*
 * The File library's card in the Lab: its folder pictures alone, the full window being too big
 * for a card. Every few seconds one folder lights and opens, as it does under a dragged file.
 * Decorative, and still under reduced motion.
 */

const SHOWN = FOLDERS.slice(0, 3);
const EMPTY = new Set<string>();

export function FolderPreview({ compact = false }: { compact?: boolean }) {
  const [open, setOpen] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setOpen((now) => (now + 1) % SHOWN.length), 1800);
    return () => window.clearInterval(timer);
  }, []);
  return (
    <div
      className={`${styles.root} grid! grid-cols-[minmax(0,1fr)]! h-full w-full place-items-center rounded-none! bg-none! bg-transparent! p-0!`}
      aria-hidden="true"
    >
      <ul className={compact ? "flex scale-[.67] sm:scale-90" : "flex gap-3 max-[520px]:scale-[.7] max-[390px]:scale-[.55]"}>
        {(compact ? SHOWN.slice(1, 2) : SHOWN).map((folder, i) => (
          <li
            key={folder.id}
            className={`${styles.tile} h-auto! w-[150px] bg-transparent! pt-0! border-0! shadow-none!`}
            data-over={i === open ? "move" : undefined}
          >
            <FolderArt folder={folder} people={PEOPLE} fresh={EMPTY} progress={null} done={false} />
            {!compact && <span className={styles.tileName}>{folder.name}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}
