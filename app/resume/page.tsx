import type { Metadata } from "next";
import Link from "next/link";
import clsx from "clsx";
import { FaDownload } from "react-icons/fa";
import { MdOpenInNew } from "react-icons/md";
import Header from "@/common/Header";
import ResumeControls from "@/common/resume/ResumeControls";
import ResumeHtml from "@/common/resume/ResumeHtml";
import { projects } from "@/lib/content/projects";
import { parseOptions, toSearchParams } from "@/lib/resume/options";
import { PRESET_IDS, PRESETS, type PresetId } from "@/lib/resume/presets";
import { renderResume } from "@/lib/resume/render";
import { buildResume } from "@/lib/resume/select";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Emmanuel Abebe's one-page resume, with versions for full-stack, frontend and backend roles.",
  alternates: { canonical: "/resume" },
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const linkClass = "text-indigo-600 hover:underline";

const versionHref = (id: PresetId) => {
  const q = toSearchParams({ preset: id }).toString();
  return q ? `/resume?${q}` : "/resume";
};

// One click to the resume: preview, download, open. Role versions are links
// to send with applications; customizing is tucked away.
export default async function ResumePage({ searchParams }: { searchParams: SearchParams }) {
  const raw = await searchParams;
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(raw)) if (typeof v === "string") params.set(k, v);

  const options = parseOptions(params);
  const preset = PRESETS[options.preset];
  const data = buildResume(options);
  const isCustom = options.projects !== undefined || options.groups !== undefined;
  // Only a custom selection can overflow; every standard version is tested to fit.
  const pages = isCustom ? (await renderResume(options)).pages : 1;

  const query = toSearchParams(options).toString();
  const pdfUrl = `/resume.pdf${query ? `?${query}` : ""}`;
  const downloadUrl = `${pdfUrl}${query ? "&" : "?"}download=1`;

  return (
    <div className="min-h-svh">
      <Header />
      <main className="container pb-16">
        <section className="py-10 md:py-14 max-w-4xl">
          <h1 className="font-mono text-2xl md:text-3xl font-bold mb-3">Resume</h1>
          <p className="text-sm leading-7 text-slate-700">
            {isCustom ? `A custom selection based on the ${preset.label.toLowerCase()} version.` : preset.blurb}{" "}
            <span className="text-slate-500">
              Generated from the same content as the project case studies, and
              tested to fit on one page.
            </span>
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4 font-mono text-sm">
            <a
              href={downloadUrl}
              download
              className="inline-flex items-center gap-2 bg-indigo-500 hover:bg-indigo-600 px-5 py-3 font-bold text-white"
            >
              <FaDownload size={14} /> Download PDF
            </a>
            <a
              href={pdfUrl}
              target="_blank"
              rel="noreferrer"
              className={clsx("inline-flex items-center gap-1", linkClass)}
            >
              Open in a new tab <MdOpenInNew size={14} />
            </a>
          </div>

          {/* Role versions are links (to share with an application), not a form. */}
          <nav aria-label="Resume versions" className="mt-4 font-mono text-xs text-slate-500">
            Versions:{" "}
            {PRESET_IDS.map((id, i) => (
              <span key={id}>
                {i > 0 && " · "}
                {id === options.preset && !isCustom ? (
                  <span aria-current="page" className="font-semibold text-slate-900">
                    {PRESETS[id].label}
                  </span>
                ) : (
                  <Link href={versionHref(id)} className={linkClass}>
                    {PRESETS[id].label}
                  </Link>
                )}
              </span>
            ))}
          </nav>

          {pages > 1 && (
            <p
              role="status"
              className="mt-4 border-l-4 border-amber-400 bg-amber-50 px-4 py-3 font-mono text-sm text-amber-900"
            >
              This custom selection runs to {pages} pages. Uncheck a project or a
              skill group for a one-page version.
            </p>
          )}

          <details open={isCustom} className="mt-4 font-mono text-sm">
            <summary className="cursor-pointer text-slate-600 hover:text-indigo-600">
              Customize projects and skills
            </summary>
            <div className="mt-4 border-l-2 border-slate-200 ps-4">
              <ResumeControls
                options={options}
                projects={projects.map((p) => ({ slug: p.slug, title: p.title }))}
              />
            </div>
          </details>

          {/* Desktop: the real PDF. Phones: the same content as HTML. */}
          <iframe
            key={pdfUrl}
            src={`${pdfUrl}#view=FitH`}
            title={`Resume preview: ${preset.headline}`}
            className="mt-6 hidden lg:block w-full aspect-[8.5/11] rounded-lg border border-slate-200 bg-slate-50"
          />
          <div className="mt-6 lg:hidden">
            <ResumeHtml data={data} />
          </div>
        </section>
      </main>
    </div>
  );
}
