import { describe, expect, it } from "vitest";
import { readdirSync, readFileSync } from "node:fs";
import { projects } from "@/lib/content/projects";
import { formatPeriod, formatRole, neighbours } from "@/lib/content/helpers";
import * as caseStudyPage from "@/app/projects/[slug]/page";
import sitemap from "@/app/sitemap";

const DIR = "content/projects";
const mdx = (slug: string) => readFileSync(`${DIR}/${slug}.mdx`, "utf8");

describe("case studies", () => {
  it("exist for every project, with no orphan files", () => {
    const files = readdirSync(DIR).map((f) => f.replace(/\.mdx$/, "")).sort();
    expect(files).toEqual(projects.map((p) => p.slug).sort());
  });

  it.each(projects.map((p) => [p.slug, p] as const))(
    "%s covers the problem, architecture, and decisions",
    (slug) => {
      const text = mdx(slug);
      expect(text).toMatch(/^## The problem$/m);
      expect(text).toMatch(/^## Architecture$/m);
      expect(text).toMatch(/^## Key decisions and tradeoffs$/m);
      // The page renders the title as <h1>; the body starts at <h2>.
      expect(text).not.toMatch(/^# /m);
    }
  );

  it("draws diagrams with ASCII plus box-drawing lines only", () => {
    // Arrows and symbols (→ ▶ × …) render at a different width than the
    // box-drawing characters and knock the right-hand borders out of line.
    for (const p of projects) {
      const blocks = mdx(p.slug).match(/```text\n[\s\S]*?```/g) ?? [];
      for (const block of blocks) {
        expect(block, p.slug).toMatch(/^[\x00-\x7F─│┌┐└┘├┤┬┴┼]*$/);
      }
    }
  });

  it("states individual contributions for team projects", () => {
    for (const p of projects.filter((p) => p.team)) {
      expect(mdx(p.slug), p.slug).toMatch(/^## My contributions$/m);
    }
  });

  it("gives run instructions when there's a download but no live demo", () => {
    for (const p of projects.filter((p) => p.links.download && !p.links.demo)) {
      expect(mdx(p.slug), p.slug).toMatch(/^## Install and play$/m);
    }
  });
});

describe("case study route", () => {
  it("prerenders every slug and 404s anything else", () => {
    expect(caseStudyPage.dynamicParams).toBe(false);
    expect(caseStudyPage.generateStaticParams()).toEqual(
      projects.map((p) => ({ slug: p.slug }))
    );
  });

  it("is listed in the sitemap", () => {
    const urls = sitemap().map((e) => e.url);
    for (const p of projects) {
      expect(urls).toContain(`https://www.emmanuelabebe.com/projects/${p.slug}`);
    }
  });
});

describe("helpers", () => {
  it.each([
    [{ start: "2025-11" }, "Nov 2025 – present"],
    [{ start: "2025-05", end: "2025-07" }, "May – Jul 2025"],
    [{ start: "2024-12", end: "2025-02" }, "Dec 2024 – Feb 2025"],
  ])("formatPeriod(%j) = %s", (period, expected) => {
    expect(formatPeriod(period)).toBe(expected);
  });

  it("mentions team size in the role", () => {
    const asl = projects.find((p) => p.slug === "asl-translator")!;
    expect(formatRole(asl)).toBe("Front-end developer · team of 6");
  });

  it("links neighbours in site order", () => {
    expect(neighbours(projects[0].slug).prev).toBeUndefined();
    expect(neighbours(projects[0].slug).next?.slug).toBe(projects[1].slug);
    expect(neighbours(projects.at(-1)!.slug).next).toBeUndefined();
  });
});
