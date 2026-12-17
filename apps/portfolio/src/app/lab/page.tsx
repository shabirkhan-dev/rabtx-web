import type { Metadata } from "next";
import Link from "next/link";
import { Undo2 } from "lucide-react";
import { LabList } from "@/components/lab/lab-list";
import { PageColumn } from "@/components/page-column";
import { SiteFooter } from "@/components/site-footer";
import { ThemeToggle } from "@/components/theme-toggle";

const description = "Shabir Khan’s interactive experiments in UI design, animation and browser rendering.";

export const metadata: Metadata = {
  title: "Lab",
  description,
  openGraph: { title: "Shabir Khan’s Lab", description, url: "/lab" },
  alternates: { canonical: "/lab" },
};

export default function LabPage() {
  return (
    <PageColumn>
      <div className="flex flex-col gap-16 md:gap-[88px]">
        <div className="flex flex-col gap-8">
        <header className="flex flex-col gap-5">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="flex items-center gap-2 text-sm leading-5 text-muted transition-colors hover-capable:hover:text-foreground"
            >
              <Undo2 className="size-4" strokeWidth={1.5} />
              Home
            </Link>
            <ThemeToggle />
          </div>
          <h1 className="font-hand text-[36px] leading-10 font-normal">Lab</h1>
          <p className="max-w-[440px] text-sm leading-5 tracking-[-0.0064em] text-muted">
            Small experiments, kept apart from client work: interface studies, rendering tricks and
            components I build or take apart to learn how they work. Each one runs live in the page.
          </p>
        </header>
        <LabList />
        </div>
        <SiteFooter />
      </div>
    </PageColumn>
  );
}
