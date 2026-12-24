import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: { unoptimized: true },
  devIndicators: false,
  async redirects() {
    return [
      { source: "/loi", destination: "/waitlist/", permanent: true },
      { source: "/loi/", destination: "/waitlist/", permanent: true },
      // Models, logs, and every deck but the community deck are no longer hosted here.
      {
        source: "/mocsi/:file((?!MOCSI-CommunityDeck\\.pdf).*\\.(?:pdf|xlsx|md|zip))",
        destination: "/plan/",
        permanent: false,
      },
      { source: "/funders", destination: "/plan/", permanent: true },
      { source: "/funders/", destination: "/plan/", permanent: true },
    ];
  },
};

export default nextConfig;
