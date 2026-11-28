import type { Metadata } from "next";
import { FaDownload } from "react-icons/fa";
import { MdOpenInNew } from "react-icons/md";
import Header from "@/common/Header";
import ResumeControls from "@/common/resume/ResumeControls";
import ResumeHtml from "@/common/resume/ResumeHtml";
import { projects } from "@/lib/content/projects";
import { parseOptions, toSearchParams } from "@/lib/resume/options";
import { PRESETS } from "@/lib/resume/presets";
import { renderResume } from "@/lib/resume/render";
import { buildResume } from "@/lib/resume/select";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Emmanuel Abebe's one-page resume, with versions for full-stack, frontend and backend roles.",
  alternates: { canonical: "/resume" },
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function ResumePage({ searchParams }: { searchParams: SearchParams }) {
  const raw = await searchParams;
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(raw)) if (typeof v === "string") params.set(k, v);

  const options = parseOptions(params);
  const preset = PRESETS[options.preset];
  const data = buildResume(options);
  const { pages } = await renderResume(options);

  const query = toSearchParams(options).toString();
  const pdfUrl = `/resume.pdf${query ? `?${query}` : ""}`;
  const downloadUrl = `${pdfUrl}${query ? "&" : "?"}download=1`;

  return (
    <div className="min-h-svh">
      <Header />
      <main className="container pb-16">
        <section className="py-10 md:py-14">
          <h1 className="font-mono text-2xl md:text-3xl font-bold mb-3">Resume</h1>
          <p className="text-sm leading-7 text-slate-700 max-w-3xl">
            Choose the role you&apos;re hiring for to see the version of my resume
            built for it: each role brings forward the projects and skills that
            match. You can also add or remove projects and skill groups, and every
            version has its own link to share.
          </p>

          <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
            <aside>
              <ResumeControls
                options={options}
                projects={projects.map((p) => ({ slug: p.slug, title: p.title }))}
              />
            </aside>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-4 font-mono text-sm mb-4">
                <a
                  href={downloadUrl}
                  download
                  className="inline-flex items-center gap-2 bg-indigo-500 hover:bg-indigo-600 px-5 py-3 font-bold text-white"
                >
                  <FaDownload size={14} /> Download PDF ({preset.label})
                </a>
                <a
                  href={pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-indigo-600 hover:underline"
                >
                  Open in a new tab <MdOpenInNew size={14} />
                </a>
              </div>

              {pages > 1 && (
                <p role="status" className="mb-4 border-l-4 border-amber-400 bg-amber-50 px-4 py-3 font-mono text-sm text-amber-900">
                  This custom selection runs to {pages} pages. For a one-page version,
                  uncheck a project or a skill group, or go back to the standard version.
                </p>
              )}

              {/* Desktop: the real PDF. Phones: the same content as HTML. */}
              <iframe
                key={pdfUrl}
                src={`${pdfUrl}#view=FitH`}
                title={`Resume preview: ${preset.headline}`}
                className="hidden lg:block w-full aspect-[8.5/11] rounded-lg border border-slate-200 bg-slate-50"
              />
              <div className="lg:hidden">
                <ResumeHtml data={data} />
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
