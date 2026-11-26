import type { MetadataRoute } from "next";
import { profile } from "@/lib/content/profile";
import { projects } from "@/lib/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => new URL(path, profile.website).toString();
  return [
    { url: url("/"), changeFrequency: "monthly", priority: 1 },
    { url: url("/projects"), changeFrequency: "monthly", priority: 0.8 },
    { url: url("/resume"), changeFrequency: "monthly", priority: 0.8 },
    ...projects.map((p) => ({
      url: url(`/projects/${p.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
