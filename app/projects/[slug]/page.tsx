import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import clsx from "clsx";
import { FaDownload, FaGithub } from "react-icons/fa";
import { MdOutlineComputer } from "react-icons/md";

import Header from "@/common/Header";
import ProjectVideo from "@/common/ProjectVideo";
import { projectHref } from "@/common/ProjectCard";
import { findTech } from "@/common/techIcons";
import { formatPeriod, formatRole, getProject, neighbours } from "@/lib/content/helpers";
import { projects } from "@/lib/content/projects";

type Params = { slug: string };

// Every case study is prerendered; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.oneLiner,
    alternates: { canonical: projectHref(project.slug) },
    openGraph: { title: project.title, description: project.oneLiner, type: "article" },
  };
}

const STATUS_LABEL = { "in-progress": "In progress", complete: "Complete" } as const;

export default async function CaseStudyPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { default: CaseStudy } = await import(`@/content/projects/${slug}.mdx`);
  const { prev, next } = neighbours(slug);
  const images = [project.media?.thumbnail, ...(project.media?.gallery ?? [])].filter(
    (img) => img !== undefined
  );

  return (
    <div className="min-h-svh">
      <Header />
      <main className="container pb-16">
        <article className="py-10 md:py-14 max-w-4xl">
          <Link
            href="/projects"
            className="font-mono text-sm text-indigo-600 hover:underline"
          >
            &larr; All projects
          </Link>

          <h1 className="font-mono text-2xl md:text-3xl font-bold mt-4 mb-3">
            {project.title}
          </h1>
          <p className="text-base leading-7 text-slate-800">{project.oneLiner}</p>

          <dl className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-sm">
            <div>
              <dt className="text-xs uppercase tracking-wide text-slate-500">Status</dt>
              <dd className="mt-1 text-slate-900">{STATUS_LABEL[project.status]}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-slate-500">When</dt>
              <dd className="mt-1 text-slate-900">{formatPeriod(project.period)}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-slate-500">Role</dt>
              <dd className="mt-1 text-slate-900">{formatRole(project)}</dd>
            </div>
          </dl>

          {project.note && (
            <p className="mt-5 text-sm text-slate-500 italic">{project.note}</p>
          )}

          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tech stack">
            {project.stack.map((s) => {
              const tech = findTech(s);
              return (
                <li
                  key={s}
                  className="inline-flex items-center gap-1.5 font-mono text-xs rounded border border-slate-200 bg-slate-50 px-2 py-1 text-slate-700"
                >
                  {tech && (
                    <tech.Icon
                      size={12}
                      className={clsx("shrink-0", tech.className ?? "text-indigo-600")}
                      aria-hidden
                    />
                  )}
                  {s}
                </li>
              );
            })}
          </ul>

          <div className="mt-5 flex flex-wrap gap-5 font-mono text-sm">
            {project.links.demo && (
              <ExternalLink href={project.links.demo} Icon={MdOutlineComputer}>
                live demo
              </ExternalLink>
            )}
            {project.links.download && (
              <ExternalLink href={project.links.download} Icon={FaDownload}>
                download
              </ExternalLink>
            )}
            {project.links.repo && (
              <ExternalLink href={project.links.repo} Icon={FaGithub}>
                source code
              </ExternalLink>
            )}
          </div>

          {project.media?.video && (
            <figure id="video" className="mt-8 scroll-mt-28">
              <ProjectVideo video={project.media.video} />
              <figcaption className="mt-2 font-mono text-xs text-slate-500">
                {project.media.video.title}
              </figcaption>
            </figure>
          )}

          {images.length > 0 && (
            <div
              className={clsx(
                "mt-8 grid gap-4",
                images.length > 1 && "sm:grid-cols-2"
              )}
            >
              {images.map((img, i) => (
                <figure
                  key={img.src}
                  className={clsx(i === 0 && images.length > 2 && "sm:col-span-2")}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={1280}
                    height={800}
                    sizes="(min-width: 896px) 896px, 100vw"
                    priority={i === 0}
                    className="w-full h-auto rounded-xl border border-slate-200"
                  />
                  {img.caption && (
                    <figcaption className="mt-2 font-mono text-xs text-slate-500">
                      {img.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          )}

          <div className="mt-4">
            <CaseStudy />
          </div>

          <nav
            aria-label="More projects"
            className="mt-16 pt-6 border-t border-gray-300 flex flex-col sm:flex-row justify-between gap-4 font-mono text-sm"
          >
            {prev ? (
              <Link href={projectHref(prev.slug)} className="text-indigo-600 hover:underline">
                &larr; {prev.title}
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link
                href={projectHref(next.slug)}
                className="text-indigo-600 hover:underline sm:text-right"
              >
                {next.title} &rarr;
              </Link>
            )}
          </nav>
        </article>
      </main>
    </div>
  );
}

function ExternalLink({
  href,
  Icon,
  children,
}: {
  href: string;
  Icon: React.ComponentType<{ size?: number }>;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="flex gap-2 items-center text-indigo-600 hover:underline"
    >
      <Icon size={14} />
      {children}
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
