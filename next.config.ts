import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Case studies live in content/projects/*.mdx and are imported by
  // app/projects/[slug]/page.tsx; .mdx isn't used for routes directly.
  pageExtensions: ["ts", "tsx", "mdx"],
  // The resume PDF reads its TTFs from disk at request time.
  outputFileTracingIncludes: {
    "/resume.pdf": ["./assets/fonts/**/*"],
  },
};

const withMDX = createMDX({
  options: {
    // Plugins are passed by name so they work under Turbopack.
    remarkPlugins: ["remark-gfm"],
  },
});

export default withMDX(nextConfig);
