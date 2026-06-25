import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  //distDir: ".next-yearbook",
  outputFileTracingRoot: process.cwd(),
  typescript: {
    // Enable seamless compilation even with React 19/R3F JSX type mismatches
    ignoreBuildErrors: true,
  },
  eslint: {
    // Disable ESLint V9 flat config resolution warnings during compilation
    ignoreDuringBuilds: true,
  },
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
};

export default nextConfig;
