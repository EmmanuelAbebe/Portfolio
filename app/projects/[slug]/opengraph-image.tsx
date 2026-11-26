import { getProject } from "@/lib/content/helpers";
import { projects } from "@/lib/content/projects";
import { OG_SIZE, renderOgImage } from "@/lib/og";

export const alt = "Project case study";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug)!;
  return renderOgImage({ title: project.title, subtitle: project.oneLiner });
}
