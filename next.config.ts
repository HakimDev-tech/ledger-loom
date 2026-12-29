import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  output: "export",
  trailingSlash: true,
  basePath: "/ledger-loom",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
