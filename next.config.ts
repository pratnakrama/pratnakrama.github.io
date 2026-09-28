import type { NextConfig } from "next";

const isGithubActions = process.env.GITHUB_ACTIONS || false;
let repo = "";
if (process.env.GITHUB_REPOSITORY) {
  repo = process.env.GITHUB_REPOSITORY.replace(/.*?\//, "");
}

// If deployed on GitHub Pages as a project repo (e.g. username.github.io/kalrekha), set basePath
const basePath = isGithubActions && repo && !repo.includes(".github.io") ? `/${repo}` : "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || (basePath ? basePath : undefined),
  reactStrictMode: true,
};

export default nextConfig;
