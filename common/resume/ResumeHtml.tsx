import type { ResumeData } from "@/lib/resume/select";

// HTML version of the PDF for small screens, where inline PDFs work badly.
// Same data as the PDF, minus the email: the site itself never shows it.
export default function ResumeHtml({ data }: { data: ResumeData }) {
  const contact = data.contact.filter((c) => !c.url?.startsWith("mailto:"));
  const heading = "font-sans text-xs font-bold uppercase text-indigo-600 border-b border-indigo-600 pb-1 mb-2 mt-5";

  return (
    <article className="font-sans text-[13px] leading-5 text-slate-900 border border-slate-200 rounded-lg p-5 bg-white shadow-sm">
      <h2 className="text-xl font-bold">{data.name}</h2>
      <p className="text-indigo-600 font-medium">{data.headline}</p>
      <p className="mt-1 text-xs text-slate-600">
        {contact.map((c, i) => (
          <span key={c.label}>
            {i > 0 && " · "}
            {c.url ? (
              <a href={c.url} className="hover:underline" target="_blank" rel="noreferrer">
                {c.label}
              </a>
            ) : (
              c.label
            )}
          </span>
        ))}
      </p>

      <h3 className={heading}>Summary</h3>
      <p>{data.summary}</p>

      {data.experience.length > 0 && (
        <>
          <h3 className={heading}>Experience</h3>
          {data.experience.map((e) => (
            <div key={`${e.org}-${e.title}`} className="mb-3">
              <p className="font-semibold">
                {e.title}, {e.org}
              </p>
              <p className="text-xs text-slate-600">{e.meta}</p>
              <ul className="list-disc ps-4 mt-1 space-y-0.5">
                {e.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </>
      )}

      {data.projects.length > 0 && (
        <>
          <h3 className={heading}>Projects</h3>
          {data.projects.map((p) => (
            <div key={p.slug} className="mb-3">
              <p className="font-semibold">
                {p.title}
                {p.aiNote && <span className="ms-2 text-xs italic font-normal text-slate-600">{p.aiNote}</span>}
              </p>
              <p className="text-xs text-slate-600">{p.meta}</p>
              <p className="text-xs text-slate-600">{p.stack}</p>
              <ul className="list-disc ps-4 mt-1 space-y-0.5">
                {p.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </>
      )}

      {data.skills.length > 0 && (
        <>
          <h3 className={heading}>Skills</h3>
          {data.skills.map((g) => (
            <p key={g.group}>
              <span className="font-semibold">{g.group}:</span> {g.items}
            </p>
          ))}
        </>
      )}

      <h3 className={heading}>Education</h3>
      {data.education.map((e) => (
        <p key={e}>{e}</p>
      ))}

      {data.certifications.length > 0 && (
        <>
          <h3 className={heading}>Certifications</h3>
          {data.certifications.map((c) => (
            <p key={c}>{c}</p>
          ))}
        </>
      )}
    </article>
  );
}
