import type { NextConfig } from "next";
import { siteBeforeFileRewrites } from "./src/lib/static-site";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async rewrites() {
    return {
      beforeFiles: siteBeforeFileRewrites(),
    };
  },
};

export default nextConfig;