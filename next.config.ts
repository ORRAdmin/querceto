import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: false,
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/q/xmas26",
        destination: "/discover",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
