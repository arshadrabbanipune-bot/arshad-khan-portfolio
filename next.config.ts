import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  async redirects() {
    // Ridgeline Typing was renamed KeyTrek in 1.6: old links keep working.
    return [
      { source: "/ridgeline-typing", destination: "/keytrek", permanent: true },
      { source: "/ridgeline-typing/:path*", destination: "/keytrek/:path*", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        // Installers always download as a file instead of opening in the browser.
        source: "/downloads/:file*.exe",
        headers: [
          { key: "Content-Type", value: "application/vnd.microsoft.portable-executable" },
          { key: "Content-Disposition", value: "attachment" },
          { key: "X-Content-Type-Options", value: "nosniff" },
        ],
      },
    ];
  },
};

export default nextConfig;
