import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the local preview independent from production build output.
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
  images: { minimumCacheTTL: 3600, qualities: [75, 85, 90], remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }] },
};

export default nextConfig;
