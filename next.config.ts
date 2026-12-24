import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: { unoptimized: true },
  devIndicators: false,
  async redirects() {
    return [
      { source: "/loi", destination: "/waitlist/", permanent: true },
      { source: "/loi/", destination: "/waitlist/", permanent: true },
      // Decks, models, and working files are no longer hosted here.
      {
        source: "/mocsi/:file(.*\\.(?:pdf|xlsx|md|zip))",
        destination: "/plan/",
        permanent: false,
      },
      { source: "/funders", destination: "/plan/", permanent: true },
      { source: "/funders/", destination: "/plan/", permanent: true },
    ];
  },
};

export default nextConfig;
