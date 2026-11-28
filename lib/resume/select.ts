import { formatPeriod, formatRole } from "@/lib/content/helpers";
import { profile } from "@/lib/content/profile";
import type { Project } from "@/lib/content/types";
import { orderProjects, skillsFor, type ResumeOptions } from "./options";
import { PRESETS } from "./presets";

export type { ResumeOptions } from "./options";

export type ResumeLink = { label: string; url?: string };

export type ResumeData = {
  name: string;
  headline: string;
  contact: ResumeLink[];
  summary: string;
  experience: {
    title: string;
    org: string;
    meta: string;
    bullets: string[];
  }[];
  projects: {
    slug: string;
    title: string;
    meta: string;
    aiNote?: string;
    stack: string;
    bullets: string[];
    links: ResumeLink[];
  }[];
  skills: { group: string; items: string }[];
  education: string[];
  certifications: string[];
};

/** "https://www.example.com/a/" → "example.com/a": readable on paper. */
export function displayUrl(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

function projectLinks(p: Project): ResumeLink[] {
  const links: ResumeLink[] = [];
  if (p.links.demo) links.push({ label: displayUrl(p.links.demo), url: p.links.demo });
  if (p.links.repo) links.push({ label: displayUrl(p.links.repo), url: p.links.repo });
  else if (p.links.download) links.push({ label: displayUrl(p.links.download), url: p.links.download });
  return links;
}

export function buildResume(options: ResumeOptions): ResumeData {
  const preset = PRESETS[options.preset];
  const selected = orderProjects(options.projects ?? preset.projects, options.preset);
  const groups = skillsFor(options.preset).filter(
    (g) => !options.groups || options.groups.includes(g.group)
  );

  const contact: ResumeLink[] = [];
  if (profile.email) contact.push({ label: profile.email, url: `mailto:${profile.email}` });
  contact.push({ label: displayUrl(profile.website), url: profile.website });
  contact.push({ label: profile.links.github.label, url: profile.links.github.url });
  contact.push({ label: profile.links.linkedin.label, url: profile.links.linkedin.url });
  if (profile.location) contact.push({ label: profile.location });

  return {
    name: profile.name,
    headline: preset.headline,
    contact,
    summary: preset.summary,
    experience: profile.experience.map((e) => ({
      title: e.title,
      org: e.org,
      meta: [formatPeriod(e.period), e.location].filter(Boolean).join(" · "),
      bullets: e.bullets,
    })),
    projects: selected.map((p) => ({
      slug: p.slug,
      title: p.title,
      meta: `${formatPeriod(p.period)} · ${formatRole(p)}`,
      aiNote: p.aiAssisted ? "Built with Claude Code" : undefined,
      // The AI credit is the note above, not a stack item.
      stack: p.stack.filter((s) => !s.startsWith("Claude")).join(", "),
      bullets: p.resumeBullets,
      links: projectLinks(p),
    })),
    skills: groups.map((g) => ({
      group: g.group,
      items: g.items.map((s) => (s.note ? `${s.label} (${s.note})` : s.label)).join(", "),
    })),
    education: profile.education.map((e) => `${e.degree}, ${e.school}, ${e.year}`),
    certifications: profile.certifications.map((c) => `${c.name}, ${c.issuer}, ${c.year}`),
  };
}

export function resumeFilename(options: ResumeOptions): string {
  const tag = PRESETS[options.preset].label
    .split(/[^A-Za-z0-9]+/)
    .filter(Boolean)
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join("");
  return `${profile.name.replace(/\s+/g, "-")}-Resume-${tag}.pdf`;
}
