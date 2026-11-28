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
  const roleSkills = skillsFor(options.preset);
  const groups = roleSkills.map((g) => g.group);
  const selectedProjects = options.projects ?? preset.projects;
  const selectedGroups = options.groups ?? groups;
  const presets = PRESET_IDS.map((id) => PRESETS[id]);
  // Which role versions include each project, so readers can see the mapping.
  const rolesFor = (slug: string) => presets.filter((r) => r.projects.includes(slug));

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
        <legend className="font-semibold text-slate-900 mb-1">Role you&apos;re hiring for</legend>
        <p className="text-xs leading-5 text-slate-500 mb-3">
          Each role has its own version, with the projects and skills that fit it.
        </p>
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
              {p.id === "best" && <span aria-hidden="true">★ </span>}
              {p.label}
            </label>
          ))}
        </div>
        <p className="mt-3 text-xs leading-5 text-slate-600" aria-live="polite">
          {preset.blurb}
        </p>
      </fieldset>

      <fieldset>
        <legend className="font-semibold text-slate-900 mb-1">Projects</legend>
        <p className="text-xs leading-5 text-slate-500 mb-3">
          Checked projects are on this version. Under each one: the roles it&apos;s
          included for.
        </p>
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
                  <span className="block text-xs text-slate-500">
                    {rolesFor(p.slug).length === 0 ? (
                      "Optional: add it to any version"
                    ) : (
                      <>
                        In:{" "}
                        {rolesFor(p.slug).map((r, i) => (
                          <span key={r.id}>
                            {i > 0 && " · "}
                            <span className={clsx(r.id === options.preset && "font-semibold text-indigo-600")}>
                              {r.label}
                            </span>
                          </span>
                        ))}
                      </>
                    )}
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
