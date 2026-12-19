import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The only image is the pre-sized logo, so skip runtime image optimization
  // (on Cloudflare it would need an extra Images binding).
  images: { unoptimized: true },
};

export default nextConfig;
