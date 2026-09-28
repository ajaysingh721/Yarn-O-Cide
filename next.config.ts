import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: '/health',
        destination: '/api/health', // Ensure this points to a simple static json if needed
      },

    ];
  },
  crossOrigin: 'anonymous',
  output: 'standalone',
};

export default nextConfig;
