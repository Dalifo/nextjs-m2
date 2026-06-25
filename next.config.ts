import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* cacheComponents was tested for the PPR exercise, but Next 16 rejects
   * route segment configs like `dynamic` and `revalidate` while it is enabled.
   */
};

export default nextConfig;
