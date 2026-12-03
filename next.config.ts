import type { NextConfig } from "next";

const r2PublicUrl = process.env.R2_PUBLIC_BASE_URL;
const r2Pattern = (() => {
  if (!r2PublicUrl) return [];
  try {
    const url = new URL(r2PublicUrl);
    return [{ protocol: url.protocol.replace(":", "") as "http" | "https", hostname: url.hostname, pathname: `${url.pathname.replace(/\/$/, "")}/**` }];
  } catch {
    return [];
  }
})();

const nextConfig: NextConfig = {
  async headers() {
    return [{
      source: "/:path*",
      headers: [{ key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" }],
    }];
  },
  // Seller pages live at /@handle (a folder named "@handle" would be a parallel route, so rewrite instead).
  async rewrites() {
    return [{ source: "/@:handle", destination: "/u/:handle" }];
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "picsum.photos" },
      ...r2Pattern,
    ],
  },
};

export default nextConfig;
