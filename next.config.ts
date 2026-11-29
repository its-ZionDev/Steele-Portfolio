import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Runs Tailwind v4 on every CSS file through its Turbopack loader (there is no postcss config).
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
