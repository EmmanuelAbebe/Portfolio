// URL <-> options and the preset-driven ordering. Kept free of the profile
// (which holds the email) so client components can import it safely.
import { projects } from "@/lib/content/projects";
import { skillGroups } from "@/lib/content/skills";
import type { Project } from "@/lib/content/types";
import { DEFAULT_PRESET, PRESET_IDS, PRESETS, type PresetId } from "./presets";

export type ResumeOptions = {
  preset: PresetId;
  /** Explicit project selection; undefined means the preset's default. */
  projects?: string[];
  /** Skill groups to show; undefined means every group with matching skills. */
  groups?: string[];
};

const projectBySlug = new Map(projects.map((p) => [p.slug, p]));
const allGroupTitles = skillGroups.map((g) => g.title);

/** Skill groups (with their filtered items) for a preset, in its order. */
export function skillsFor(presetId: PresetId) {
  const preset = PRESETS[presetId];
  const rank = (title: string) => {
    const i = preset.groupOrder.indexOf(title);
    return i === -1 ? preset.groupOrder.length + allGroupTitles.indexOf(title) : i;
  };
  return skillGroups
    .map((g) => ({
      group: g.title,
      items: g.items.filter(
        (s) => s.emphasis || !s.focus || s.focus.some((f) => preset.focus.includes(f))
      ),
    }))
    .filter((g) => g.items.length > 0)
    .sort((a, b) => rank(a.group) - rank(b.group));
}

/** Preset's own projects first (in its order), then any extras in site order. */
export function orderProjects(slugs: string[], presetId: PresetId): Project[] {
  const presetOrder = PRESETS[presetId].projects;
  const rank = (slug: string) => {
    const i = presetOrder.indexOf(slug);
    return i === -1 ? 100 + projects.findIndex((p) => p.slug === slug) : i;
  };
  return [...new Set(slugs)]
    .filter((s) => projectBySlug.has(s))
    .sort((a, b) => rank(a) - rank(b))
    .map((s) => projectBySlug.get(s)!);
}

// ---- URL <-> options. Only non-default parts go in the URL. ----

const list = (v: string | null) => (v === null ? undefined : v.split(",").filter(Boolean));

export function parseOptions(params: URLSearchParams): ResumeOptions {
  const p = params.get("preset");
  const preset = PRESET_IDS.includes(p as PresetId) ? (p as PresetId) : DEFAULT_PRESET;
  const projectsParam = list(params.get("projects"))?.filter((s) => projectBySlug.has(s));
  const groupsParam = list(params.get("skills"))?.filter((g) => allGroupTitles.includes(g));
  return { preset, projects: projectsParam, groups: groupsParam };
}

export function toSearchParams(options: ResumeOptions): URLSearchParams {
  const params = new URLSearchParams();
  if (options.preset !== DEFAULT_PRESET) params.set("preset", options.preset);
  const preset = PRESETS[options.preset];
  const same = (a: string[], b: string[]) =>
    a.length === b.length && [...a].sort().join() === [...b].sort().join();
  if (options.projects && !same(options.projects, preset.projects)) {
    params.set("projects", orderProjects(options.projects, options.preset).map((p) => p.slug).join(","));
  }
  const defaultGroups = skillsFor(options.preset).map((g) => g.group);
  if (options.groups && !same(options.groups, defaultGroups)) {
    params.set("skills", defaultGroups.filter((g) => options.groups!.includes(g)).join(","));
  }
  return params;
}

