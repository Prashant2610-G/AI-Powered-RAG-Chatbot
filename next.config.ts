import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  serverExternalPackages: ["pdf-parse-fork", "pdf2json"],
};

export default nextConfig;
