"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { Bot, Cable, FileSearch } from "lucide-react";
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

export function Skills() {
  const [active, setActive] = useState(0);
  return (
    <section id="skills" className="scroll-mt-8">
      <SectionTitle>Skills</SectionTitle>
      <div
        role="tablist"
        aria-label="Skill categories"
        className="mt-4 flex rounded-full bg-surface p-1 sm:w-fit"
      >
        {skills.map(({ area }, i) => (
          <button
            key={area}
            id={`skill-tab-${i}`}
            type="button"
            role="tab"
            aria-selected={active === i}
            aria-controls={`skill-panel-${i}`}
            tabIndex={active === i ? 0 : -1}
            className="min-h-11 min-w-11 grow cursor-pointer rounded-full px-1 text-[13px] font-medium text-muted transition-colors hover-capable:aria-[selected=false]:hover:text-foreground aria-selected:bg-foreground aria-selected:text-background min-[375px]:px-2 min-[375px]:text-sm sm:px-5"
            onClick={() => setActive(i)}
            onKeyDown={(event) => {
              const count = skills.length;
              const next = {
                ArrowRight: (i + 1) % count,
                ArrowLeft: (i + count - 1) % count,
                Home: 0,
                End: count - 1,
              }[event.key];
              if (next === undefined) return;
              event.preventDefault();
              setActive(next);
              document.getElementById(`skill-tab-${next}`)?.focus();
            }}
          >
            {area}
          </button>
        ))}
      </div>
      {skills.map(({ area, items }, i) => (
        <div
          key={area}
          role="tabpanel"
          id={`skill-panel-${i}`}
          aria-labelledby={`skill-tab-${i}`}
          hidden={active !== i}
          tabIndex={0}
          className="mt-5 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <ul className="grid grid-cols-2 gap-x-2 gap-y-4 min-[350px]:px-1 sm:grid-cols-3 sm:gap-y-5">
            {items.map((skill) => (
              <li key={skill.name} className="flex items-center gap-1.5 text-[13px] leading-5 tracking-tight min-[360px]:gap-2.5 min-[360px]:text-sm min-[400px]:text-[15px]">
                <span aria-hidden className="grid size-6 shrink-0 place-items-center min-[350px]:size-7">
                  <SkillIcon skill={skill} />
                </span>
                {skill.name}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
