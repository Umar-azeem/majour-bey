import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Official Cornerstone First Mortgage logo and Majour Bey's headshot.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cfmtg.com",
        pathname: "/wp-content/uploads/**",
      },
    ],
  },
};

export default nextConfig;
