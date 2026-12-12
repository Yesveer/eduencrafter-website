import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Campus Training & Placement page is disabled (src/app/_college-partnerships); send old links to its replacement.
  async redirects() {
    return [{ source: "/college-partnerships", destination: "/placement-industry-connect", permanent: false }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
