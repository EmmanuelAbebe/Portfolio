import type { Metadata } from "next";
import Header from "@/common/Header";
import { ProjectCard } from "@/common/ProjectCard";
import { projects } from "@/lib/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Case studies of everything I've built: problem, architecture, data model, decisions and tradeoffs, and honest status.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <div className="min-h-svh">
      <Header />
      <main className="container pb-16">
        <section className="py-10 md:py-14">
          <h1 className="font-mono text-2xl md:text-3xl font-bold mb-3">
            Projects
          </h1>
          <p className="text-sm leading-7 text-slate-700 mb-10 max-w-3xl">
            Everything I&apos;ve built, most complete first. Each case study covers
            the problem, the architecture, the data model, the decisions I&apos;d
            defend, and what&apos;s still unfinished.
          </p>
          <div className="flex flex-col gap-10">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} headingLevel="h2" />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
