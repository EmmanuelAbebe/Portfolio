import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/common/Header";
import { projectHref } from "@/common/ProjectCard";
import { projects } from "@/lib/content/projects";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

const linkClass = "text-indigo-600 hover:underline";

export default function NotFound() {
  return (
    <div className="min-h-svh">
      <Header />
      <main className="container pb-16">
        <section className="py-10 md:py-14 max-w-3xl">
          <p className="font-mono text-sm font-semibold text-indigo-600">404</p>
          <h1 className="font-mono text-2xl md:text-3xl font-bold mt-2 mb-3">
            Page not found
          </h1>
          <p className="text-sm leading-7 text-slate-700">
            The page you were looking for doesn&apos;t exist or has moved.
          </p>

          <nav aria-label="Suggested pages" className="mt-8 flex flex-wrap gap-5 font-mono text-sm">
            <Link href="/" className={linkClass}>
              &larr; Home
            </Link>
            <Link href="/projects" className={linkClass}>
              All projects
            </Link>
            <Link href="/resume" className={linkClass}>
              Resume
            </Link>
            <Link href="/#contacts" className={linkClass}>
              Contact me
            </Link>
          </nav>

          {/* A broken project link is the likeliest way to land here. */}
          <h2 className="font-mono font-semibold text-slate-900 border-b border-gray-300 py-2 mt-12 mb-4">
            Looking for a project?
          </h2>
          <ul className="space-y-3">
            {projects.map((p) => (
              <li key={p.slug} className="text-sm leading-6">
                <Link href={projectHref(p.slug)} className={`font-mono font-semibold ${linkClass}`}>
                  {p.title}
                </Link>
                <p className="text-slate-600">{p.oneLiner}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
