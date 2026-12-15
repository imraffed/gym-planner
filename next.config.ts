import type { NextConfig } from "next";

// STATIC_EXPORT=1 builds a fully static site (GitHub Pages). The deploy workflow removes
// src/app/api and src/proxy.ts first, since a static host cannot run them.
const isStatic = process.env.STATIC_EXPORT === "1";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // Not supported together with a static export.
  cacheComponents: !isStatic,
  partialPrefetching: !isStatic,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  ...(isStatic ? { output: "export" as const, basePath, trailingSlash: true, images: { unoptimized: true } } : {}),
};

export default nextConfig;
