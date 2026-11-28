import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { FaBookOpen, FaDownload, FaGithub, FaYoutube } from "react-icons/fa";
import { MdOutlineComputer } from "react-icons/md";
import { Accordion } from "./Accordion";
import type { Project } from "@/lib/content/types";
import { findTech } from "@/common/techIcons";
import { AccordionGroup } from "./AccordionGroup";

export function projectHref(slug: string) {
  return `/projects/${slug}`;
}

type Props = {
  project: Project;
  /** h3 under the home page's "Projects" h2; h2 on /projects. */
  headingLevel?: "h2" | "h3";
};

export function ProjectCard({ project, headingLevel = "h3" }: Props) {
  const Heading = headingLevel;
  const href = projectHref(project.slug);
  return (
    <article className="flex flex-col md:flex-row md:justify-between gap-6 border-b border-gray-200 pb-10">
      {project.media?.thumbnail && (
        <Link
          href={href}
          tabIndex={-1}
          aria-hidden
          // Above the text on phones; on the right from md up.
          className="block w-full md:w-80 md:order-last shrink-0 self-start overflow-hidden rounded-xl border border-slate-200 bg-slate-100 hover:border-indigo-300"
        >
          <Image
            src={project.media.thumbnail.src}
            alt=""
            width={640}
            height={400}
            sizes="(min-width: 768px) 320px, 100vw"
            className="aspect-16/10 w-full object-cover object-top"
          />
        </Link>
      )}

      <div className="flex flex-1 flex-col gap-3 min-w-0 max-w-3xl">
        <Heading className="font-mono text-lg font-bold">
          <Link href={href} className="hover:text-indigo-600 hover:underline">
            {project.title}
          </Link>
        </Heading>
        <p className="text-sm leading-6 text-slate-800">{project.oneLiner}</p>

        {project.note && (
          <p className="text-sm text-slate-500 italic">{project.note}</p>
        )}

        <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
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

        <ul className="text-sm leading-6 text-slate-700 list-disc ps-5 space-y-1 wrap-break-word">
          {project.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>

        {project.details && (
          <div className="mt-1">
            <AccordionGroup defaultOpenKey="problem">
              <Accordion itemKey="problem" heading="problem">
                <p className="text-sm leading-6 text-slate-700 whitespace-normal wrap-break-word">
                  {project.details.problem ?? ""}
                </p>
              </Accordion>
              <Accordion itemKey="arch" heading="architecture">
                <p className="text-sm leading-6 text-slate-700 whitespace-normal wrap-break-word">
                  {project.details.architecture ?? ""}
                </p>
              </Accordion>
              <Accordion itemKey="decisions" heading="decisions & tradeoffs">
                <ul className="text-sm leading-6 text-slate-700 list-disc ps-5 space-y-1">
                  {(project.details.decisions ?? []).map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </Accordion>
            </AccordionGroup>
          </div>
        )}

        <div className="mt-1 flex flex-row flex-wrap gap-5 font-mono text-sm">
          <Link
            href={href}
            className="flex gap-2 items-center font-semibold text-indigo-600 hover:underline"
          >
            <FaBookOpen size={14} />
            case study<span className="sr-only">: {project.title}</span>
          </Link>
          {project.media?.video && (
            <Link
              href={`${href}#video`}
              className="flex gap-2 items-center text-indigo-600 hover:underline"
            >
              <FaYoutube size={14} />
              video demo<span className="sr-only">: {project.title}</span>
            </Link>
          )}
          {project.links.repo && (
            <a
              href={project.links.repo}
              className="flex gap-2 items-center text-indigo-600 hover:underline"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub size={14} />
              source code <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
          {project.links.demo && (
            <a
              href={project.links.demo}
              className="flex gap-2 items-center text-indigo-600 hover:underline"
              target="_blank"
              rel="noreferrer"
            >
              <MdOutlineComputer size={14} />
              live demo <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
          {project.links.download && (
            <a
              href={project.links.download}
              className="flex gap-2 items-center text-indigo-600 hover:underline"
              target="_blank"
              rel="noreferrer"
            >
              <FaDownload size={14} />
              download <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
