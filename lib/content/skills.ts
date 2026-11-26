import type { SkillGroup } from "./types";

// Only list what I can explain and defend in an interview.
export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    items: [
      { label: "TypeScript", icon: "typescript", emphasis: true, focus: ["frontend", "backend"] },
      { label: "JavaScript", icon: "javascript", focus: ["frontend", "backend"] },
      { label: "Python", icon: "python", focus: ["backend", "data", "ml"] },
      { label: "SQL", icon: "sql", focus: ["backend", "data"] },
      { label: "Java", icon: "java", note: "coursework" },
    ],
  },
  {
    title: "Frontend",
    items: [
      { label: "React", icon: "react", emphasis: true, focus: ["frontend"] },
      { label: "Next.js", icon: "nextjs", emphasis: true, focus: ["frontend", "backend"] },
      { label: "Tailwind CSS", icon: "tailwind", focus: ["frontend"] },
      { label: "HTML", icon: "html", focus: ["frontend"] },
      { label: "CSS", icon: "css", focus: ["frontend"] },
    ],
  },
  {
    title: "Backend",
    items: [
      { label: "Node.js", icon: "node", focus: ["backend"] },
      { label: "FastAPI", icon: "fastapi", focus: ["backend", "ml"] },
      { label: "Flask", icon: "flask", focus: ["backend"] },
      { label: "Stripe API", icon: "stripe", focus: ["backend"] },
    ],
  },
  {
    title: "Data",
    items: [
      { label: "PostgreSQL", icon: "postgres", emphasis: true, focus: ["backend", "data"] },
      { label: "Prisma", icon: "prisma", emphasis: true, focus: ["backend", "data"] },
      { label: "SQLAlchemy", icon: "sqlalchemy", focus: ["backend", "data"] },
    ],
  },
  {
    title: "Tooling",
    items: [
      { label: "Git", icon: "git", focus: ["devops"] },
      { label: "Linux", icon: "linux", focus: ["devops"] },
      { label: "Docker", icon: "docker", focus: ["devops"] },
      { label: "Vercel", icon: "vercel", focus: ["devops"] },
      { label: "Claude Code", icon: "claude", note: "AI pair programming" },
    ],
  },
];
