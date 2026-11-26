import { describe, expect, it } from "vitest";
import { findTech } from "@/common/techIcons";
import { projects } from "@/lib/content/projects";
import { skillGroups } from "@/lib/content/skills";

const stackLabels = [...new Set(projects.flatMap((p) => p.stack))];
const skillLabels = skillGroups.flatMap((g) => g.items.map((s) => s.label));

describe("findTech", () => {
  it.each([
    ["JavaScript", "JavaScript"],
    ["Java", "Java"],
    ["GitHub Actions", "GitHub Actions"],
    ["Git", "Git"],
    ["SQLite + SQLModel", "SQLite"],
    ["SQL", "SQL"],
    ["Python (polars, LightGBM, FAISS)", "Python"],
    ["Stripe API", "Stripe"],
    ["Next.js (App Router)", "Next.js"],
    ["Claude (Claude Code)", "Claude"],
  ])("%s → %s", (label, name) => {
    expect(findTech(label)?.name).toBe(name);
  });

  it("matches only at a word boundary", () => {
    expect(findTech("Vitest")).toBeUndefined();
    expect(findTech("Reactor")).toBeUndefined();
  });

  it.each([...stackLabels, ...skillLabels])("%s has an icon", (label) => {
    expect(findTech(label)).toBeDefined();
  });
});

// Stack items that are deliberately not on the Skills list (libraries and
// concepts rather than skills I'd claim). A new stack item must either become
// a skill or be added here, so the two lists can't drift silently.
const NOT_SKILLS: string[] = [
  "Auth.js",
  "Session auth",
  "JWT",
  "Google", // Google OAuth 2.0
  "Zod",
  "WebSockets",
  "Bootstrap",
  "SQLite",
  "Stockfish",
  "chess.js",
  "Blender",
];

describe("skills cover the project stacks", () => {
  const skillTechs = new Set(skillLabels.map((l) => findTech(l)?.name));
  const stackTechs = new Set(stackLabels.map((l) => findTech(l)?.name));

  it("every stack tech is a skill or explicitly excluded", () => {
    const missing = [...stackTechs].filter(
      (t) => !skillTechs.has(t) && !NOT_SKILLS.includes(t!)
    );
    expect(missing).toEqual([]);
  });

  it("has no stale exclusions", () => {
    for (const t of NOT_SKILLS) expect(stackTechs.has(t)).toBe(true);
  });
});
