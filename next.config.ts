import type { NextConfig } from "next";

// Threads growth dashboards live in a separate Vercel project (mat-threads-dashboard).
const DASHBOARD = "https://mat-threads-dashboard.vercel.app";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.notparth.com" }],
        destination: "https://notparth.com/:path*",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      { source: "/threads/:path*", destination: `${DASHBOARD}/threads/:path*` },
    ];
  },
};

export default nextConfig;
