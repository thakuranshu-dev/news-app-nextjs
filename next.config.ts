import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
      protocol: 'https',
      hostname: '**',
      },
    ], //allowed for all external image sources
  },
};

export default nextConfig;
