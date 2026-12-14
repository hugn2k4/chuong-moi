import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Thiệp được cá nhân hoá theo từng khách nên dùng render động thông thường.
  cacheComponents: false,
  // Ảnh xem trước khi dán link đọc font và ảnh từ ổ đĩa: đóng gói kèm khi deploy.
  outputFileTracingIncludes: {
    "/m/*/opengraph-image": [
      "./node_modules/@fontsource/fraunces/files/fraunces-{latin,vietnamese}-400-{normal,italic}.woff",
      "./node_modules/@fontsource/be-vietnam-pro/files/be-vietnam-pro-{latin,vietnamese}-500-normal.woff",
      "./public/images/toa-nha.jpg",
    ],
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
