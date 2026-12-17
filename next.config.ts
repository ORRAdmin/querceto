import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: false,
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/depeqzb6z/**",
      },
    ],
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
