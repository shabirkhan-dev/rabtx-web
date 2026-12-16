import { readFileSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import { cache, type CSSProperties } from "react";
import { ArrowUpRight, Bot, Cable, FileSearch, X } from "lucide-react";
import { highlights, skills, type Skill, type SkillGroup } from "@/data/profile";
import { SectionTitle } from "@/components/page-column";
import { SkillDialog } from "@/components/skill-dialog";
import { SkillArt } from "@/components/skill-art";
import { Github } from "@/components/brand-icons";

const symbols = {
  agents: <Bot className="text-blue-600 dark:text-blue-400" />,
  retrieval: <FileSearch className="text-emerald-600 dark:text-emerald-400" />,
  api: <Cable className="text-violet-600 dark:text-violet-400" />,
};

// Embed the local artwork when the page is built. Hidden dialogs otherwise defer
// image and mask requests until the first tap, leaving empty slots on slow networks.
const skillImage = cache((filename: string) => {
  const file = readFileSync(path.join(process.cwd(), "public", "skills", filename));
  if (filename.endsWith(".webp")) return `data:image/webp;base64,${file.toString("base64")}`;
  return `data:image/svg+xml,${encodeURIComponent(file.toString("utf8"))}`;
});

function SkillIcon({ skill }: { skill: Skill }) {
  if ("symbol" in skill) return symbols[skill.symbol];
  if ("logo" in skill) {
    return (
      <Image
        alt=""
        src={skillImage(skill.logo)}
        width={24}
        height={24}
        loading="eager"
        decoding="sync"
        className={skill.logo === "amazonwebservices.svg" ? "rounded-md dark:bg-white" : "rounded-sm"}
      />
    );
  }

  const image = skillImage(`${skill.icon}.svg`);
  return (
    <span
      style={{
        backgroundColor: skill.hex ? `color-mix(in srgb, #${skill.hex} 85%, var(--foreground))` : "var(--foreground)",
        "--mark": `url("${image}")`,
        WebkitMask: "var(--mark) center / contain no-repeat",
        mask: "var(--mark) center / contain no-repeat",
      } as CSSProperties}
    />
  );
}

function SkillRow({ group }: { group: SkillGroup }) {
  const project = highlights.find(({ id }) => id === group.project);
  const titleId = `skills-${group.art}`;

  const trigger = (
    <>
      <span className="size-12 shrink-0 motion-safe:transition-transform motion-safe:duration-300 hover-capable:motion-safe:group-hover:-translate-y-0.5 min-[360px]:size-14 sm:size-16">
        <SkillArt art={group.art} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-medium tracking-tight min-[390px]:text-[17px]">{group.area}</span>
        <span className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-[13px] text-muted min-[390px]:gap-x-4 sm:text-sm">
          {group.items.slice(0, 3).map((skill) => (
            <span key={skill.name} className="inline-flex items-center gap-1.5 max-[440px]:last:hidden">
              <span aria-hidden className="grid size-4 shrink-0 [&>*]:size-full">
                <SkillIcon skill={skill} />
              </span>
              {skill.name}
            </span>
          ))}
        </span>
      </span>
    </>
  );

  return (
    <SkillDialog titleId={titleId} trigger={trigger}>
      <div className="px-5 pb-[max(24px,env(safe-area-inset-bottom))] sm:px-6">
        <div className="sticky top-0 z-10 flex items-center gap-3 bg-background py-4">
          <span className="size-11 shrink-0"><SkillArt art={group.art} /></span>
          <h3 id={titleId} className="flex-1 text-lg font-semibold tracking-tight sm:text-xl">{group.area}</h3>
          <form method="dialog">
            <button aria-label="Close skills" className="grid size-11 cursor-pointer place-items-center rounded-full bg-surface hover-capable:hover:bg-raised">
              <X className="size-5" aria-hidden />
            </button>
          </form>
        </div>
        <ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-4 text-sm tracking-tight">
          {group.items.map((skill) => (
            <li key={skill.name} className="flex min-w-0 items-center gap-2">
              <span aria-hidden className="grid size-5 shrink-0 [&>*]:size-full">
                <SkillIcon skill={skill} />
              </span>
              {skill.name}
            </li>
          ))}
        </ul>
        {project?.github && (
          <div className="mt-7 rounded-2xl bg-inset px-4 pt-4 pb-2 ring-1 ring-line">
            <p className="text-[15px] leading-6 text-pretty text-muted">{group.example}</p>
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-medium underline-offset-4 hover-capable:hover:underline">
              <Github className="size-4" aria-hidden /> {project.name} on GitHub
              <ArrowUpRight className="size-4" aria-hidden />
            </a>
          </div>
        )}
      </div>
    </SkillDialog>
  );
}

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-8">
      <SectionTitle>Skills</SectionTitle>
      <ul className="mt-3 -mb-3">
        {skills.map((group) => <SkillRow key={group.area} group={group} />)}
      </ul>
    </section>
  );
}
