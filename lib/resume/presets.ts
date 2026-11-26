import type { Focus } from "@/lib/content/types";

export type PresetId = "fullstack" | "frontend" | "backend";

export type Preset = {
  id: PresetId;
  label: string;
  headline: string;
  summary: string;
  /** Skills tagged with any of these make the cut (plus core and untagged ones). */
  focus: Focus[];
  /** Default projects, most relevant first. */
  projects: string[];
  /** Skill group order. Groups not listed come after, in site order. */
  groupOrder: string[];
};

// Summaries only claim what the case studies back up.
export const PRESETS: Record<PresetId, Preset> = {
  fullstack: {
    id: "fullstack",
    label: "Full-stack",
    headline: "Junior Full-Stack Engineer",
    summary:
      "Full-stack TypeScript developer building Next.js apps end to end: React front ends, typed API routes, PostgreSQL schemas with Prisma, authentication, and Stripe payments.",
    focus: ["frontend", "backend", "data", "devops"],
    projects: ["coachmechess", "studio-reservation", "salon-booking"],
    groupOrder: ["Languages", "Frontend", "Backend", "Data", "Tooling", "Machine learning"],
  },
  frontend: {
    id: "frontend",
    label: "Frontend",
    headline: "Junior Frontend Engineer",
    summary:
      "Frontend developer working in React, Next.js and TypeScript: responsive, mobile-first interfaces, browser-heavy features (Web Workers, WebSockets, in-browser hand tracking), and 3D with Three.js.",
    focus: ["frontend", "systems", "devops"],
    projects: ["coachmechess", "gridline-gp", "asl-translator"],
    groupOrder: ["Languages", "Frontend", "Tooling", "Backend", "Data", "Machine learning"],
  },
  backend: {
    id: "backend",
    label: "Backend",
    headline: "Junior Backend Engineer",
    summary:
      "Backend-leaning developer: APIs in Next.js route handlers and FastAPI, PostgreSQL data modeling with Prisma, role-based access control, transactional booking logic, and an offline Python ML pipeline.",
    focus: ["backend", "data", "ml", "devops"],
    projects: ["coachmechess", "salon-booking", "studio-reservation"],
    groupOrder: ["Languages", "Backend", "Data", "Machine learning", "Tooling", "Frontend"],
  },
};

export const DEFAULT_PRESET: PresetId = "fullstack";
export const PRESET_IDS = Object.keys(PRESETS) as PresetId[];
