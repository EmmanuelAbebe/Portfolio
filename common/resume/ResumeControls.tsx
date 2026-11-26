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

// Rewrites the URL; the server renders the preview and PDF for it. Controls
// update optimistically so clicks feel instant while the preview catches up.
// Imports only options/presets, never the profile, so the email stays server-side.
export default function ResumeControls({ options: serverOptions, projects }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const [pending, startTransition] = useTransition();
  const [options, setOptions] = useOptimistic(serverOptions);

  const preset = PRESETS[options.preset];
  const groups = skillsFor(options.preset).map((g) => g.group);
  const selectedProjects = options.projects ?? preset.projects;
  const selectedGroups = options.groups ?? groups;
  const presets = PRESET_IDS.map((id) => PRESETS[id]);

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
    <div className={clsx("space-y-8 font-mono text-sm", pending && "opacity-60")} aria-busy={pending}>
      <fieldset>
        <legend className="font-semibold text-slate-900 mb-3">Role</legend>
        <div className="flex flex-wrap gap-2">
          {presets.map((p) => (
            <label
              key={p.id}
              className={clsx(
                "cursor-pointer border px-3 py-2 has-focus-visible:outline-2 has-focus-visible:outline-indigo-500",
                options.preset === p.id
                  ? "border-indigo-500 bg-indigo-50 text-indigo-700 font-semibold"
                  : "border-slate-300 hover:border-indigo-300"
              )}
            >
              <input
                type="radio"
                name="preset"
                value={p.id}
                checked={options.preset === p.id}
                onChange={() => go({ preset: p.id })}
                className="sr-only"
              />
              {p.label}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="font-semibold text-slate-900 mb-3">Projects</legend>
        <ul className="space-y-2">
          {projects.map((p) => (
            <li key={p.slug}>
              <label className="flex items-start gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="mt-1 accent-indigo-600"
                  checked={selectedProjects.includes(p.slug)}
                  onChange={() =>
                    go({ ...options, projects: toggle(selectedProjects, p.slug) })
                  }
                />
                <span>
                  {p.title}
                  {preset.projects.includes(p.slug) && (
                    <span className="ms-2 text-xs text-indigo-600">recommended</span>
                  )}
                </span>
              </label>
            </li>
          ))}
        </ul>
      </fieldset>

      <fieldset>
        <legend className="font-semibold text-slate-900 mb-3">Skill groups</legend>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {groups.map((g) => (
            <li key={g}>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="accent-indigo-600"
                  checked={selectedGroups.includes(g)}
                  onChange={() => go({ ...options, groups: toggle(selectedGroups, g) })}
                />
                {g}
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
          Reset to the {presets.find((p) => p.id === options.preset)?.label.toLowerCase()} defaults
        </button>
      )}
    </div>
  );
}
