import type { NextConfig } from "next";

/** Static export: the site runs on any Hostinger plan, no Node process needed. */
const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: { root: __dirname },
};

export default config;
