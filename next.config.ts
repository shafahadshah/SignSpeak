import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      // Add any other image hosts used in your project here, e.g.:
      // { protocol: 'https', hostname: 'another-host.com' },
    ],
  },
};

export default nextConfig;