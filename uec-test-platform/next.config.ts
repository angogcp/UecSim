import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Explicitly configure src directory
  experimental: {
    // Ensure proper handling of src directory structure
  },
  // Set output file tracing root to current project directory to avoid parent workspace confusion
  outputFileTracingRoot: path.join(__dirname),
  // Configure page and app directories
  pageExtensions: ['tsx', 'ts', 'jsx', 'js'],
  // Ensure proper TypeScript configuration
  typescript: {
    // During builds, don't fail on TypeScript errors
    ignoreBuildErrors: false,
  },
};

export default nextConfig;
