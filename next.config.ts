import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GitHub Pages only serves static files, so build to plain HTML/CSS/JS in /out
  output: "export",
  // next/image's optimizer needs a server; GitHub Pages has none
  images: { unoptimized: true },
  // /projects -> /projects/index.html, which GitHub Pages serves without 404s
  trailingSlash: true,

  // Only needed for a PROJECT page (repo NOT named <username>.github.io),
  // e.g. https://<username>.github.io/portfolio/ -> basePath: "/portfolio"
  // basePath: "/portfolio",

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
