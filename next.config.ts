import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/blog/semantic-search-part-2", destination: "/blog/semantic-search", permanent: true },
    ];
  },
  images: {
    qualities: [75, 90],
  },
};

export default nextConfig;
