"use client";

import clsx from "clsx";
import { usePathname, useRouter } from "next/navigation";
import { useOptimistic, useTransition } from "react";
import { skillsFor, toSearchParams, type ResumeOptions } from "@/lib/resume/options";
import { PRESET_IDS, PRESETS } from "@/lib/resume/presets";

type Props = {
  /** The options the server rendered the current preview for. */
  options: ResumeOptions;
  /** Every project, in site order. */
  projects: { slug: string; title: string }[];
};

// The "Customize" panel on /resume. It rewrites the URL; the server renders the
// preview and PDF for it. Controls update optimistically so clicks feel
// instant. Imports only options/presets, never the profile, so the email stays
// server-side. Choosing a version is done with the version links, not here.
export default function ResumeControls({ options: serverOptions, projects }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const [pending, startTransition] = useTransition();
  const [options, setOptions] = useOptimistic(serverOptions);

  const preset = PRESETS[options.preset];
  const roleSkills = skillsFor(options.preset);
  const selectedProjects = options.projects ?? preset.projects;
  const selectedGroups = options.groups ?? roleSkills.map((g) => g.group);
  // Which versions include each project, so readers can see the mapping.
  const versionsFor = (slug: string) =>
    PRESET_IDS.map((id) => PRESETS[id]).filter((v) => v.projects.includes(slug));

  const go = (next: ResumeOptions) => {
    const q = toSearchParams(next).toString();
    startTransition(() => {
      setOptions(next);
      router.replace(q ? `${pathname}?${q}` : pathname, { scroll: false });
    });
  };

  const toggle = (list: string[], item: string) =>
    list.includes(item) ? list.filter((x) => x !== item) : [...list, item];

  const isCustom = options.projects !== undefined || options.groups !== undefined;

  return (
    <div className={clsx("space-y-8", pending && "opacity-60")} aria-busy={pending}>
      <fieldset>
        <legend className="font-semibold text-slate-900 mb-1">Projects</legend>
        <p className="text-xs leading-5 text-slate-500 mb-3">
          Under each project: the versions that include it.
        </p>
        <ul className="space-y-2">
          {projects.map((p) => (
            <li key={p.slug}>
              <label className="flex items-start gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="mt-1 accent-indigo-600"
                  checked={selectedProjects.includes(p.slug)}
                  onChange={() => go({ ...options, projects: toggle(selectedProjects, p.slug) })}
                />
                <span>
                  {p.title}
                  <span className="block text-xs text-slate-500">
                    In:{" "}
                    {versionsFor(p.slug).map((v, i) => (
                      <span key={v.id}>
                        {i > 0 && " · "}
                        <span className={clsx(v.id === options.preset && "font-semibold text-indigo-600")}>
                          {v.label}
                        </span>
                      </span>
                    ))}
                  </span>
                </span>
              </label>
            </li>
          ))}
        </ul>
      </fieldset>

      <fieldset>
        <legend className="font-semibold text-slate-900 mb-1">Skill groups</legend>
        <p className="text-xs leading-5 text-slate-500 mb-3">
          The skills on the {preset.label.toLowerCase()} version, by group.
        </p>
        <ul className="space-y-2">
          {roleSkills.map(({ group, items }) => (
            <li key={group}>
              <label className="flex items-start gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="mt-1 accent-indigo-600"
                  checked={selectedGroups.includes(group)}
                  onChange={() => go({ ...options, groups: toggle(selectedGroups, group) })}
                />
                <span>
                  {group}
                  <span className="block text-xs text-slate-500">
                    {items.map((s) => s.label).join(", ")}
                  </span>
                </span>
              </label>
            </li>
          ))}
        </ul>
      </fieldset>

      {isCustom && (
        <button
          type="button"
          onClick={() => go({ preset: options.preset })}
          className="text-indigo-600 hover:underline"
        >
          Back to the standard {preset.label.toLowerCase()} version
        </button>
      )}
    </div>
  );
}
