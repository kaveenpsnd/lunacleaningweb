import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export for Cloudflare Pages: `next build` writes plain HTML/CSS/JS to ./out.
  // Note: cacheComponents and partialPrefetching are not supported with static exports
  // (see node_modules/next/dist/docs/app/guides/static-exports.md), so they stay off.
  output: "export",
  // Emit /fi/index.html instead of /fi.html so Cloudflare Pages serves clean URLs.
  trailingSlash: true,
  // The default image optimizer needs a server; use pre-sized images instead.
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
