import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
      // `import.meta.glob("…/*.mdx", { query: "?raw" })` in src/lib/content.ts loads posts as
      // strings through the module graph, so edits hot-reload and nothing is read from disk at runtime.
      "*.mdx": { condition: { query: "?raw" }, type: "text" },
      "*.md": { condition: { query: "?raw" }, type: "text" },
    },
  },
};

export default nextConfig;
