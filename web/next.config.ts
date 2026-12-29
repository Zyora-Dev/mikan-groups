import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Render's free/starter instances have limited memory; keep image work modest.
  images: {
    // WebP only: AVIF is far slower to convert and stalled on the small server.
    formats: ["image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  poweredByHeader: false,
  compress: true,

  async redirects() {
    return [
      // Renamed after its first address had been shared.
      {
        source: "/projects/tank-farms/four-tank-storage-facility",
        destination: "/projects/tank-farms/tank-storage-facility",
        permanent: true,
      },
      // One case study, listed in two categories.
      {
        source: "/projects/plant-modelling-and-bim/terminal-firewater-system",
        destination: "/projects/fire-protection-systems/terminal-firewater-system",
        permanent: true,
      },
    ];
  },

  async headers() {
    return [
      {
        // The demo must not compete with the real domain in search results.
        source: "/:path*",
        has: [{ type: "host", value: "mikan-demo.zyora.in" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        // Hero clips and photography are immutable once published.
        source: "/media/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
};

export default nextConfig;
