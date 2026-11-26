import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Case studies live in content/projects/*.mdx and are imported by
  // app/projects/[slug]/page.tsx; .mdx isn't used for routes directly.
  pageExtensions: ["ts", "tsx", "mdx"],
};

const withMDX = createMDX({
  options: {
    // Plugins are passed by name so they work under Turbopack.
    remarkPlugins: ["remark-gfm"],
  },
});

export default withMDX(nextConfig);
