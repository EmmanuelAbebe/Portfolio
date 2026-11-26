import type { SkillGroup } from "./types";

// Only list what I can explain and defend in an interview.
export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    items: [
      { label: "TypeScript", emphasis: true, focus: ["frontend", "backend"] },
      { label: "JavaScript", focus: ["frontend", "backend"] },
      { label: "Python", focus: ["backend", "data", "ml"] },
      { label: "SQL", focus: ["backend", "data"] },
      { label: "Java", note: "coursework" },
    ],
  },
  {
    title: "Frontend",
    items: [
      { label: "React", emphasis: true, focus: ["frontend"] },
      { label: "Next.js", emphasis: true, focus: ["frontend", "backend"] },
      { label: "Tailwind CSS", focus: ["frontend"] },
      { label: "HTML", focus: ["frontend"] },
      { label: "CSS", focus: ["frontend"] },
      { label: "Three.js", focus: ["frontend", "systems"] },
      { label: "Electron", focus: ["frontend", "systems"] },
    ],
  },
  {
    title: "Backend",
    items: [
      { label: "Node.js", focus: ["backend"] },
      { label: "FastAPI", focus: ["backend", "ml"] },
      { label: "Flask", focus: ["backend"] },
      { label: "Stripe API", focus: ["backend"] },
    ],
  },
  {
    title: "Data",
    items: [
      { label: "PostgreSQL", emphasis: true, focus: ["backend", "data"] },
      { label: "Prisma", emphasis: true, focus: ["backend", "data"] },
      { label: "SQLAlchemy", focus: ["backend", "data"] },
    ],
  },
  {
    title: "Machine learning",
    items: [
      { label: "PyTorch", focus: ["ml"] },
      { label: "MediaPipe", focus: ["ml", "frontend"] },
    ],
  },
  {
    title: "Tooling",
    items: [
      { label: "Git", focus: ["devops"] },
      { label: "GitHub Actions", focus: ["devops"] },
      { label: "Vite", focus: ["frontend", "devops"] },
      { label: "Linux", focus: ["devops"] },
      { label: "Docker", focus: ["devops"] },
      { label: "Vercel", focus: ["devops"] },
      { label: "Claude Code", note: "AI pair programming" },
    ],
  },
];
