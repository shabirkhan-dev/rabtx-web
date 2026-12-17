import { readFileSync } from "node:fs";
import path from "node:path";
import { experiments, getExperiment } from "@/data/lab";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return experiments.map(({ slug }) => ({ slug }));
}

// Publish only the files explicitly listed for each demo, as one static response.
export async function GET(_request: Request, { params }: RouteContext<"/lab/source/[slug]">) {
  const experiment = getExperiment((await params).slug);
  if (!experiment) return new Response(null, { status: 404 });

  const folder = path.join(process.cwd(), "src/components/lab", experiment.slug);
  const files = experiment.files.map((name) => ({
    name,
    code: readFileSync(path.join(folder, name), "utf8"),
  }));
  return Response.json(files, { headers: { "X-Robots-Tag": "noindex" } });
}
