import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

const nextConfig = (phase: string): NextConfig => ({
  distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
  output: "export",
  images: {
    unoptimized: true,
  },
});

export default nextConfig;
