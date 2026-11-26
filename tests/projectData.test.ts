import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { projects } from "@/lib/projectData";

describe("project data", () => {
  it("has unique slugs", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it.each(projects.map((p) => [p.slug, p] as const))(
    "%s has https links, a stack and highlights",
    (_, p) => {
      for (const url of Object.values(p.links)) {
        if (url) expect(url).toMatch(/^https:\/\//);
      }
      expect(p.stack.length).toBeGreaterThan(0);
      expect(p.highlights.length).toBeGreaterThan(0);
    }
  );

  it("points thumbnails at files that exist in public/", () => {
    for (const p of projects) {
      const thumb = p.media?.thumbnail;
      if (thumb) expect(existsSync(join("public", thumb))).toBe(true);
    }
  });
});
