import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ['better-sqlite3'],
  async rewrites() {
    return [
      {
        source: '/health',
        destination: '/api/health', // Ensure this points to a simple static json if needed
      },

    ];
  },
  crossOrigin: 'anonymous',
};

export default nextConfig;
