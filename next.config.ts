import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Static export: `npm run build` writes the site to ./out for S3 hosting.
  output: "export",
  // Folders with index.html so /projects and /projects/slug resolve on S3.
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
