import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Plain files only, so the site can be served by GitHub Pages
  // (https://lipsum.fun). `next build` writes it to out/.
  output: "export",
  // Emit `<route>/index.html` instead of `<route>.html` so GitHub Pages serves
  // `/apps/crescendo/` directly and 301-redirects `/apps/crescendo` to it,
  // making both URLs work.
  trailingSlash: true,
  images: {
    // There's no server to resize images, so they're served as they are.
    // Keep files in assets/ small: about 3x the size they're shown at.
    unoptimized: true,
  },
  experimental: {
    agentFeedback: true,
  },
  // cacheComponents and partialPrefetching are left off: they don't work
  // with output: "export" yet (node_modules/next/dist/docs/app/guides/
  // static-exports.md, "With Cache Components").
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
