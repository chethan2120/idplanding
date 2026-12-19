import type { NextConfig } from "next";

// Static export for Hostinger (out/) + Vercel. No server runtime features.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true, // /projects -> /projects/index.html (clean reloads on Hostinger)
  images: { unoptimized: true },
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
