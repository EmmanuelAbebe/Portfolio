import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { profile } from "@/lib/content/profile";
import { projects } from "@/lib/content/projects";
import { parseOptions, skillsFor, toSearchParams } from "@/lib/resume/options";
import { DEFAULT_PRESET, PRESET_IDS, PRESETS } from "@/lib/resume/presets";
import { renderResume } from "@/lib/resume/render";
import { buildResume } from "@/lib/resume/select";
import ResumeHtml from "@/common/resume/ResumeHtml";
import { GET } from "@/app/resume.pdf/route";

const q = (s: string) => new URLSearchParams(s);

describe("resume PDF", () => {
  it.each(PRESET_IDS)("the %s preset fits on one page", async (preset) => {
    const { pdf, pages } = await renderResume({ preset });
    expect(Buffer.from(pdf).subarray(0, 5).toString()).toBe("%PDF-");
    expect(pages).toBe(1);
  }, 20_000);

  it("reports when a selection spills onto a second page", async () => {
    const { pages } = await renderResume({
      preset: "fullstack",
      projects: projects.map((p) => p.slug),
    });
    expect(pages).toBeGreaterThan(1);
  }, 20_000);
});

describe("best work version", () => {
  it("is listed first and is what /resume opens on", () => {
    expect(PRESET_IDS[0]).toBe("best");
    expect(DEFAULT_PRESET).toBe("best");
  });

  it("covers every skill group and names a file cleanly", async () => {
    const data = buildResume({ preset: "best" });
    expect(data.skills.length).toBe(skillsFor("best").length);
    const res = await GET(new Request("http://x/resume.pdf?preset=best&download=1"));
    expect(res.headers.get("content-disposition")).toContain('filename="Emmanuel-Abebe-Resume-BestWork.pdf"');
  }, 20_000);
});

describe("buildResume", () => {
  it.each(PRESET_IDS)("the %s preset uses its own projects, in its order", (preset) => {
    const data = buildResume({ preset });
    expect(data.projects.map((p) => p.slug)).toEqual(PRESETS[preset].projects);
    expect(data.headline).toBe(PRESETS[preset].headline);
  });

  it("respects explicit project and skill-group choices", () => {
    const data = buildResume({
      preset: "frontend",
      projects: ["salon-booking", "coachmechess"],
      groups: ["Languages"],
    });
    // Preset projects first, extras after, regardless of the order given.
    expect(data.projects.map((p) => p.slug)).toEqual(["coachmechess", "salon-booking"]);
    expect(data.skills.map((g) => g.group)).toEqual(["Languages"]);
  });

  it("credits Claude Code as a note, not a stack item", () => {
    for (const p of buildResume({ preset: "frontend" }).projects) {
      const source = projects.find((x) => x.slug === p.slug)!;
      expect(p.stack).not.toMatch(/Claude/);
      expect(Boolean(p.aiNote)).toBe(Boolean(source.aiAssisted));
    }
  });

  it("puts the email in the contact line and hides empty sections", () => {
    const data = buildResume({ preset: DEFAULT_PRESET });
    expect(data.contact[0]).toEqual({ label: profile.email, url: `mailto:${profile.email}` });
    expect(data.experience).toHaveLength(profile.experience.length);
    expect(data.certifications).toHaveLength(profile.certifications.length);
  });
});

describe("resume options in the URL", () => {
  it("keeps the default URL clean", () => {
    expect(toSearchParams({ preset: DEFAULT_PRESET }).toString()).toBe("");
    // The preset's own projects in any order still count as "not customized".
    expect(toSearchParams({ preset: "best", projects: [...PRESETS.best.projects].reverse() }).toString()).toBe("");
    expect(toSearchParams({ preset: "fullstack" }).toString()).toBe("preset=fullstack");
  });

  it("round-trips a custom selection", () => {
    const options = { preset: "backend" as const, projects: ["coachmechess", "gridline-gp"], groups: ["Data", "Languages"] };
    const back = parseOptions(toSearchParams(options));
    expect(back.preset).toBe("backend");
    expect(back.projects).toEqual(["coachmechess", "gridline-gp"]);
    expect(back.groups?.sort()).toEqual(["Data", "Languages"]);
  });

  it("ignores junk", () => {
    const o = parseOptions(q("preset=astronaut&projects=coachmechess,nope&skills=Cooking"));
    expect(o).toEqual({ preset: DEFAULT_PRESET, projects: ["coachmechess"], groups: [] });
  });
});

describe("email stays off the website", () => {
  it("is left out of the HTML preview", () => {
    const html = renderToStaticMarkup(<ResumeHtml data={buildResume({ preset: "backend" })} />);
    expect(html).not.toContain(profile.email!);
    expect(html).not.toContain("mailto:");
  });

  it("can't reach client code through the options module", () => {
    // ResumeControls (a client component) imports options.ts; the profile
    // holds the email, so options.ts must never import it.
    const src = readFileSync("lib/resume/options.ts", "utf8");
    expect(src).not.toMatch(/content\/profile|resume\/select/);
  });
});

describe("GET /resume.pdf", () => {
  it("serves an inline PDF with its page count", async () => {
    const res = await GET(new Request("http://x/resume.pdf?preset=frontend"));
    expect(res.headers.get("content-type")).toBe("application/pdf");
    expect(res.headers.get("x-resume-pages")).toBe("1");
    expect(res.headers.get("content-disposition")).toBe(
      'inline; filename="Emmanuel-Abebe-Resume-Frontend.pdf"'
    );
  }, 20_000);

  it("downloads as an attachment when asked", async () => {
    const res = await GET(new Request("http://x/resume.pdf?download=1"));
    expect(res.headers.get("content-disposition")).toMatch(/^attachment; filename="Emmanuel-Abebe-Resume-BestWork\.pdf"$/);
  }, 20_000);
});
