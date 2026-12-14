import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Thiệp được cá nhân hoá theo từng khách nên dùng render động thông thường.
  cacheComponents: false,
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
