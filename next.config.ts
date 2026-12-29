import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  ...(isGitHubPages
    ? {
        output: "export",
        trailingSlash: true,
        basePath: "/ledger-loom",
        images: {
          unoptimized: true,
        },
      }
    : {}),
};

export default nextConfig;
