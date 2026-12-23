import type { NextConfig } from "next";

/**
 * On github.io, Pages serves the site from /<repo>, so asset URLs need that
 * prefix. On a custom domain the prefix is empty, as it is in local development
 * and any other root-hosted deploy.
 */
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // Nothing here runs on a server: no API routes, no server-side data. The whole
  // font pipeline is client-side, so the app exports to plain static files.
  output: "export",
  basePath,
  images: { unoptimized: true },
};

export default nextConfig;
