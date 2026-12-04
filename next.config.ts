import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // AGENTS.md belongs to the agent kit: next dev must not append its own blocks.
  agentRules: false,
  experimental: { agentUpgrade: false },
  // Playwright entra por 127.0.0.1; sin esto Next dev bloquea sus recursos y la página no se hidrata.
  allowedDevOrigins: ["127.0.0.1"],
  cacheComponents: true,
  partialPrefetching: true,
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
