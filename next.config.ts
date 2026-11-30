import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Seller pages live at /@handle (a folder named "@handle" would be a parallel route, so rewrite instead).
  async rewrites() {
    return [{ source: "/@:handle", destination: "/u/:handle" }];
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "picsum.photos" },
    ],
  },
};

export default nextConfig;
