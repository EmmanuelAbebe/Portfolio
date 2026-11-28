import Link from "next/link";
import { ProjectCard } from "@/common/ProjectCard";
import { projects } from "@/lib/content/projects";

// Stacked, not a carousel: every featured project is visible to someone skimming.
export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  return (
    <div className="flex flex-col gap-10">
      {featured.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
      <Link
        href="/projects"
        className="self-start font-mono text-sm font-semibold text-indigo-600 hover:underline"
      >
        All {projects.length} projects &rarr;
      </Link>
    </div>
  );
}
