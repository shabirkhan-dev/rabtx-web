import { ArrowUpRight, Mail } from "lucide-react";
import { Github, Linkedin } from "@/components/brand-icons";
import { links, profile } from "@/data/profile";
import { SectionTitle } from "@/components/page-column";
import { LocalTime } from "@/components/local-time";
import { GilgitValley } from "@/components/gilgit-valley";
import { CvPicker } from "@/components/cv-picker";

const social = [
  { label: "GitHub", href: links.github, Icon: Github },
  { label: "LinkedIn", href: links.linkedin, Icon: Linkedin },
];

export function SiteFooter() {
  return (
    <footer id="contact" className="scroll-mt-8">
      <SectionTitle>Let’s talk</SectionTitle>
      <p className="mt-2 max-w-[440px] text-[15px] leading-6 text-pretty text-muted">
        {profile.availability}. I can work remotely, join a hybrid team or relocate.
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1">
        <a
          href={links.email}
          className="inline-flex min-h-11 items-center gap-2 text-[15px] font-medium underline-offset-4 hover-capable:hover:underline"
        >
          <Mail aria-hidden className="size-4" />
          {links.email.replace("mailto:", "")}
          <ArrowUpRight aria-hidden className="size-4" />
        </a>
        <ul className="flex gap-5 sm:ml-auto">
          {social.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 text-sm text-muted transition-colors hover-capable:hover:text-foreground"
              >
                <Icon aria-hidden className="size-4" strokeWidth={1.5} />
                {label}
              </a>
            </li>
          ))}
          <li>
            <CvPicker compact className="inline-flex min-h-11 items-center gap-1.5 text-sm text-muted transition-colors hover-capable:hover:text-foreground" />
          </li>
        </ul>
      </div>
      <GilgitValley />
      <div className="mt-3 flex flex-wrap justify-between gap-x-3 gap-y-1 text-xs text-muted">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p className="inline-flex items-baseline gap-2">{profile.city} <LocalTime /></p>
      </div>
    </footer>
  );
}
