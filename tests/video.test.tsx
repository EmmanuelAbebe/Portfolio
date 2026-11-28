import { afterEach, describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { youtubeId } from "@/lib/content/helpers";
import ProjectVideo from "@/common/ProjectVideo";

describe("youtubeId", () => {
  it.each([
    ["https://www.youtube.com/watch?v=abc123XYZ_-", "abc123XYZ_-"],
    ["https://youtu.be/abc123XYZ_-", "abc123XYZ_-"],
    ["https://www.youtube.com/embed/abc123XYZ_-", "abc123XYZ_-"],
    ["https://youtube.com/shorts/abc123XYZ_-?feature=share", "abc123XYZ_-"],
    ["https://www.youtube.com/watch?v=abc123XYZ_-&t=42s", "abc123XYZ_-"],
  ])("%s → %s", (url, id) => {
    expect(youtubeId(url)).toBe(id);
  });

  it.each(["https://vimeo.com/123", "not a url", "https://evil-youtube.com/watch?v=x"])(
    "rejects %s",
    (url) => expect(youtubeId(url)).toBeUndefined()
  );
});

describe("ProjectVideo", () => {
  it("embeds real videos through youtube-nocookie", () => {
    const html = renderToStaticMarkup(
      <ProjectVideo video={{ url: "https://youtu.be/abc123XYZ_-", title: "Demo" }} />
    );
    expect(html).toContain('src="https://www.youtube-nocookie.com/embed/abc123XYZ_-"');
  });

  it("never loads YouTube for a placeholder", () => {
    const html = renderToStaticMarkup(
      <ProjectVideo video={{ url: "https://www.youtube.com/watch?v=VIDEO_ID_HERE", title: "x", placeholder: true }} />
    );
    expect(html).not.toContain("<iframe");
    expect(html).toContain("placeholder");
  });
});

describe("placeholder videos", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  const load = async () => (await import("@/lib/content/projects")).projects;

  it("are absent outside development (tests, production builds)", async () => {
    vi.resetModules();
    vi.stubEnv("NODE_ENV", "production");
    for (const p of await load()) expect(p.media?.video?.placeholder, p.slug).not.toBe(true);
  });

  it("show for ASL under next dev, until the real link is added", async () => {
    vi.resetModules();
    vi.stubEnv("NODE_ENV", "development");
    const asl = (await load()).find((p) => p.slug === "asl-translator")!;
    expect(asl.media?.video?.placeholder).toBe(true);
  });
});
