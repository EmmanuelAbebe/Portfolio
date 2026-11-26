import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { projects } from "@/lib/content/projects";
import { profile } from "@/lib/content/profile";
import { skillGroups } from "@/lib/content/skills";
import About from "@/app/(sections)/About";

describe("projects", () => {
  it("has unique slugs", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it.each(projects.map((p) => [p.slug, p] as const))(
    "%s is complete enough for the site and the resume",
    (_, p) => {
      for (const url of Object.values(p.links)) {
        if (url) expect(url).toMatch(/^https:\/\//);
      }
      expect(p.slug).toMatch(/^[a-z0-9-]+$/);
      expect(p.period.start).toMatch(/^\d{4}-(0[1-9]|1[0-2])$/);
      expect(p.stack.length).toBeGreaterThan(0);
      expect(p.focus.length).toBeGreaterThan(0);
      expect(p.highlights.length).toBeGreaterThan(0);
      expect(p.resumeBullets.length).toBeGreaterThan(0);
    }
  );

  it("points every image at a file in public/", () => {
    for (const p of projects) {
      const images = [p.media?.thumbnail, ...(p.media?.gallery ?? [])];
      for (const img of images) {
        if (img) expect(existsSync(join("public", img.src)), img.src).toBe(true);
      }
    }
  });
});

describe("profile and skills", () => {
  it("uses https for every outbound link", () => {
    expect(profile.website).toMatch(/^https:\/\//);
    for (const l of Object.values(profile.links)) expect(l.url).toMatch(/^https:\/\//);
  });

  it("has no duplicate skills", () => {
    const labels = skillGroups.flatMap((g) => g.items.map((s) => s.label));
    expect(new Set(labels).size).toBe(labels.length);
  });
});

describe("About section", () => {
  // The email is for the resume PDF only; the site must never show it.
  it("never renders an email address", () => {
    const html = renderToStaticMarkup(<About />);
    expect(html).not.toContain("mailto:");
    if (profile.email) expect(html).not.toContain(profile.email);
    expect(html).toContain(profile.summary.slice(0, 40));
  });
});
