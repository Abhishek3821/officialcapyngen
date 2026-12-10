import type { NextConfig } from "next";
import { routeAliases } from "./route-aliases";

const nextConfig: NextConfig = {
  rewrites() {
    return routeAliases.map(({ source, destination }) => ({ source, destination }));
  },
  redirects() {
    return routeAliases.map(({ source, destination }) => ({
      source: destination,
      destination: source,
      permanent: true,
    }));
  },
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        // Preserve CSS Module exports and scoping; only global styles use this loader.
        condition: { not: { path: /\.module\.css$/ } },
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
