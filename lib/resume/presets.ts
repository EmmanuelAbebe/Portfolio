import type { Focus } from "@/lib/content/types";

export type PresetId = "best" | "fullstack" | "frontend" | "backend";

export type Preset = {
  id: PresetId;
  label: string;
  /** One line shown under the role buttons when this version is selected. */
  blurb: string;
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
// Key order is the button order on /resume.
// No profile import here: client components import this file, and the
// profile holds the email.
export const PRESETS: Record<PresetId, Preset> = {
  best: {
    id: "best",
    label: "Best work",
    blurb: "My strongest projects across every area, with my full skill set: a master version not tied to one role.",
    headline: "Junior Software Engineer",
    summary:
      "Software engineer who builds and ships end to end: a live AI chess coach (Stockfish in the browser, an LLM that explains, a Python ML pipeline), a cross-platform racing game with its own physics simulation and a tested release pipeline, and the front end of a team-built ASL translator that reads fingerspelling from a webcam.",
    focus: ["frontend", "backend", "data", "ml", "systems", "devops"],
    projects: ["coachmechess", "gridline-gp", "asl-translator"],
    groupOrder: ["Languages", "Frontend", "Backend", "Data", "Machine learning", "Tooling"],
  },
  fullstack: {
    id: "fullstack",
    label: "Full-stack",
    blurb: "Next.js apps end to end: front ends, API routes, PostgreSQL, auth and payments.",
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
    blurb: "React and TypeScript interfaces, browser-heavy features, and 3D with Three.js.",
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
    blurb: "APIs, data modeling, access control and transactional logic, plus a Python ML pipeline.",
    headline: "Junior Backend Engineer",
    summary:
      "Backend-leaning developer: APIs in Next.js route handlers and FastAPI, PostgreSQL data modeling with Prisma, role-based access control, transactional booking logic, and an offline Python ML pipeline.",
    focus: ["backend", "data", "ml", "devops"],
    projects: ["coachmechess", "salon-booking", "studio-reservation"],
    groupOrder: ["Languages", "Backend", "Data", "Machine learning", "Tooling", "Frontend"],
  },
};

// The version /resume opens on: the master resume.
export const DEFAULT_PRESET: PresetId = "best";
export const PRESET_IDS = Object.keys(PRESETS) as PresetId[];
