"use client";

import Image from "next/image";
import { useRef, type CSSProperties } from "react";
import { ArrowUpRight, Bot, Cable, FileSearch, X } from "lucide-react";
import { skills, type Skill } from "@/data/profile";
import { SectionTitle } from "@/components/page-column";

const symbols = {
  agents: <Bot className="text-blue-600 dark:text-blue-400" />,
  retrieval: <FileSearch className="text-emerald-600 dark:text-emerald-400" />,
  api: <Cable className="text-violet-600 dark:text-violet-400" />,
};

function SkillIcon({ skill }: { skill: Skill }) {
  if ("symbol" in skill) return symbols[skill.symbol];
  if ("logo" in skill) {
    return (
      <Image
        alt=""
        src={`/skills/${skill.logo}`}
        width={24}
        height={24}
        className={skill.logo === "amazonwebservices.svg" ? "rounded-md dark:bg-white" : "rounded-sm"}
      />
    );
  }
  return (
    <span
      className="size-6 bg-[color-mix(in_srgb,var(--brand)_85%,var(--foreground))]"
      style={{
        "--brand": skill.hex ? `#${skill.hex}` : "var(--foreground)",
        mask: `url(/skills/${skill.icon}.svg) center / contain no-repeat`,
      } as CSSProperties}
    />
  );
}

function SkillGroups({ full = false }: { full?: boolean }) {
  return (
    <div className="flex flex-col gap-6">
      {skills.map(({ area, items }) => (
        <div key={area} className={full ? "" : "sm:grid sm:grid-cols-[7rem_1fr] sm:items-center [&>h3]:sm:mb-0"}>
          <h3 className="mb-2.5 text-[13px] font-medium text-muted">{area}</h3>
          <ul className={full
            ? "grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-3"
            : "grid grid-cols-[1.12fr_.82fr_1.26fr] items-start gap-x-1 min-[390px]:gap-x-2"
          }>
            {(full ? items : items.slice(0, 3)).map((skill) => (
              <li key={skill.name} className="flex items-center gap-1 text-xs leading-5 tracking-tight min-[360px]:gap-1.5 min-[360px]:text-[13px] min-[390px]:gap-2 min-[390px]:text-sm sm:text-[15px]">
                <span aria-hidden className="grid size-4 shrink-0 place-items-center [&>*]:size-full min-[360px]:size-[18px] min-[390px]:size-5">
                  <SkillIcon skill={skill} />
                </span>
                {skill.name}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function Skills() {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <section id="skills" className="scroll-mt-8">
      <div className="mb-5 flex items-center justify-between">
        <SectionTitle>Skills</SectionTitle>
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => {
            dialog.current?.showModal();
            dialog.current?.scrollTo(0, 0);
          }}
          className="flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full text-sm text-muted hover-capable:hover:text-foreground"
        >
          All skills <ArrowUpRight className="size-4" aria-hidden />
        </button>
      </div>
      <SkillGroups />
      <dialog
        ref={dialog}
        aria-labelledby="all-skills-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="m-auto mb-0 max-h-[88dvh] w-full max-w-[560px] overflow-y-auto overscroll-contain rounded-t-3xl border border-line bg-background text-foreground backdrop:bg-black/60 sm:mb-auto sm:rounded-3xl"
      >
        <div className="px-5 pb-[max(24px,env(safe-area-inset-bottom))] sm:px-6">
          <div className="sticky top-0 z-10 mb-1 flex items-center justify-between bg-background py-3">
            <h2 id="all-skills-title" className="font-hand text-[32px] leading-10">All skills</h2>
            <form method="dialog">
              <button aria-label="Close skills" className="grid size-11 cursor-pointer place-items-center rounded-full bg-surface hover-capable:hover:bg-raised">
                <X className="size-5" aria-hidden />
              </button>
            </form>
          </div>
          <SkillGroups full />
        </div>
      </dialog>
    </section>
  );
}
