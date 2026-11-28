import { projects } from "./projects";
import type { Project } from "./types";

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatMonth(ym: string): string {
  const [y, m] = ym.split("-").map(Number);
  return `${MONTHS[m - 1]} ${y}`;
}

/** "Nov 2025 – present", "May – Jul 2025", "Mar 2024 – Jan 2025". */
export function formatPeriod({ start, end }: Project["period"]): string {
  if (!end) return `${formatMonth(start)} – present`;
  const [sy] = start.split("-");
  const [ey] = end.split("-");
  if (sy === ey) return `${formatMonth(start).split(" ")[0]} – ${formatMonth(end)}`;
  return `${formatMonth(start)} – ${formatMonth(end)}`;
}

/** "Solo developer" or "Front-end developer · team of 6". */
export function formatRole(p: Project): string {
  return p.team ? `${p.role} · team of ${p.team.size}` : p.role;
}

/** Previous and next project in site order, for case-study navigation. */
export function neighbours(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return {
    prev: i > 0 ? projects[i - 1] : undefined,
    next: i >= 0 && i < projects.length - 1 ? projects[i + 1] : undefined,
  };
}

/** "https://youtu.be/abc" / "watch?v=abc" / "/embed/abc" / "/shorts/abc" → "abc". */
export function youtubeId(url: string): string | undefined {
  try {
    const u = new URL(url);
    if (u.hostname === "youtu.be") return u.pathname.slice(1) || undefined;
    if (!/(^|\.)youtube(-nocookie)?\.com$/.test(u.hostname)) return undefined;
    const fromPath = u.pathname.match(/^\/(?:embed|shorts|live)\/([^/?#]+)/)?.[1];
    return fromPath ?? u.searchParams.get("v") ?? undefined;
  } catch {
    return undefined;
  }
}
