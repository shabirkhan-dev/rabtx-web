import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PageColumn } from "@/components/page-column";
import { ProjectDetails } from "@/components/project-details";
import { ProjectMark } from "@/components/project-mark";
import { ThemeToggle } from "@/components/theme-toggle";
import { highlights, profile, siteUrl } from "@/data/profile";

export const dynamicParams = false;

export function generateStaticParams() {
  return highlights.map(({ id }) => ({ slug: id }));
}

async function findProject({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  return highlights.find(({ id }) => id === slug) ?? notFound();
}

export async function generateMetadata(props: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const project = await findProject(props);
  const url = `/projects/${project.id}`;
  const title = `${project.name} — ${project.label}`;
  return {
    title,
    description: project.preview,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: project.preview,
      siteName: profile.name,
      url,
      images: [{ url: project.image, alt: project.name }],
    },
  };
}

export default async function ProjectPage(props: PageProps<"/projects/[slug]">) {
  const project = await findProject(props);
  const software = {
    "@context": "https://schema.org",
    "@type": project.github ? "SoftwareSourceCode" : "SoftwareApplication",
    name: project.name,
    description: project.about.join(" "),
    url: `${siteUrl}/projects/${project.id}`,
    image: `${siteUrl}${project.image}`,
    codeRepository: project.github,
    author: { "@type": "Person", "@id": `${siteUrl}/#shabir-khan`, name: profile.name, url: siteUrl },
  };
  return (
    <PageColumn wide>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(software).replace(/</g, "\\u003c") }} />
      <nav aria-label="Project" className="flex items-center justify-between">
        <Link href="/#highlights" className="inline-flex min-h-11 items-center gap-2 text-sm text-muted hover:text-foreground">
          <ArrowLeft aria-hidden className="size-4" /> {profile.name} / Projects
        </Link>
        <ThemeToggle />
      </nav>
      <article className="mt-8 flex flex-col gap-4">
        <header className="flex items-center gap-3">
          <ProjectMark id={project.id} />
          <h1 className="text-3xl font-semibold tracking-tight">{project.name}</h1>
          <span className="ml-auto font-mono text-xs text-muted">{project.year}</span>
        </header>
        <ProjectDetails project={project} />
      </article>
    </PageColumn>
  );
}
