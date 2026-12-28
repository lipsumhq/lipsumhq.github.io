import type { NextConfig } from "next";

const GO_HOST = "(?:go\\.lipsum\\.fun|go\\.localhost)";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  async redirects() {
    return [
      {
        source: "/",
        has: [{ type: "host", value: "go.lipsum.fun" }],
        destination: "https://lipsum.fun",
        permanent: false,
      },
      {
        source: "/apps/:path*",
        has: [{ type: "host", value: "go.lipsum.fun" }],
        destination: "https://lipsum.fun/apps/:path*",
        permanent: false,
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        // Route https://go.lipsum.fun/<slug> (and http://go.localhost:3000/<slug>
        // locally) to the smart redirect handler without catching dotted asset
        // filenames like /icon.svg.
        {
          source: "/:slug([^.]+)",
          has: [{ type: "host", value: GO_HOST }],
          destination: "/get/:slug",
        },
      ],
    };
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
