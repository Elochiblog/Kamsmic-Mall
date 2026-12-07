import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
  // Cache Components is left off on purpose: it is not fully supported on
  // Cloudflare Workers yet (see the OpenNext Cloudflare changelog).
  images: {
    // Images in /public are already resized and saved as WebP, so the
    // site does not need Cloudflare's paid image resizing.
    unoptimized: true,
  },
  poweredByHeader: false,
  // One address for Google: send www.kamsmicmall.com to kamsmicmall.com.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.kamsmicmall.com" }],
        destination: "https://kamsmicmall.com/:path*",
        permanent: true,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

// Lets `next dev` read Cloudflare bindings and secrets from .dev.vars.
initOpenNextCloudflareForDev();
