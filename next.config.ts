import type { NextConfig } from "next";

const config: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  devIndicators: false,
  turbopack: { root: process.cwd() },
  experimental: { cpus: 2 },
  images: { formats: ["image/webp"], minimumCacheTTL: 86400 },
  async redirects() {
    return [
      { source: "/page/:number", destination: "/blogs/", permanent: true },
      { source: "/blogs/category/:path*", destination: "/blogs/", permanent: true },
      { source: "/blogs/author/clinicspots-user/:path*", destination: "/blogs/", permanent: true },
      { source: "/robotic-kidney-cancer-surgery-in-bhubaneswar", destination: "/robotic-surgery/robotic-kidney-cancer-surgery-in-bhubaneswar/", permanent: true },
      { source: "/robotic-bladder-cancer-surgery-in-bhubaneswar", destination: "/robotic-surgery/robotic-bladder-cancer-surgery-in-bhubaneswar/", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:assetPath(images|reference-media)/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default config;
