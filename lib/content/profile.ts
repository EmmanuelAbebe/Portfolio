import type { Profile } from "./types";

export const profile: Profile = {
  name: "Emmanuel Abebe",
  headline: "Junior Software Engineer",
  headlineTags: ["React", "Next.js"],
  description:
    "Junior software engineer building full-stack TypeScript apps with React, Next.js, and PostgreSQL.",
  summary:
    "Junior software engineer building full-stack TypeScript apps: Next.js front ends, typed API routes, PostgreSQL schemas, and auth.",
  summaryBullets: [
    "Latest project: an AI chess coach that runs Stockfish in the browser, explains mistakes with an LLM, and profiles players with a Python ML pipeline.",
    "Built booking systems with availability logic, double-booking prevention, role-based admin dashboards, and Stripe payments.",
  ],
  targetRoles:
    "Junior full-stack or frontend engineer (React, Next.js, TypeScript, PostgreSQL).",
  interests: [
    "AI features backed by reliable logic, where the model explains or assists but deterministic code makes the decisions.",
    "Products with real-world constraints: scheduling, availability, payments, and data that has to stay consistent.",
    "Clean, fast interfaces that make complex workflows simple.",
  ],
  website: "https://www.emmanuelabebe.com",
  email: "emmanuelmihret@gmail.com",
  links: {
    github: {
      label: "github.com/EmmanuelAbebe",
      url: "https://github.com/EmmanuelAbebe",
    },
    linkedin: {
      label: "linkedin.com/in/emmanuel-abebe-50554bb2",
      url: "https://www.linkedin.com/in/emmanuel-abebe-50554bb2/",
    },
  },
  education: [
    {
      degree: "B.S. Computer Science",
      school: "University of Maryland Global Campus",
      year: 2025,
    },
  ],

  // ---- Resume only: fill these in. Empty values hide the section. ----
  // e.g. location: "City, ST",
  location: undefined,
  // e.g. { title: "Software Developer Intern", org: "Company", location: "Remote",
  //        period: { start: "2025-06", end: "2025-08" },
  //        bullets: ["What you built, with a number if you have one."] },
  experience: [],
  // e.g. { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", year: 2025 },
  certifications: [],
};
