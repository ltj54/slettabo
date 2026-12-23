import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";
import { siteBasePath } from "./app/site-path";

const commonConfig: NextConfig = {
  agentRules: false,
  devIndicators: false,
  experimental: { agentUpgrade: false },
  basePath: siteBasePath,
  trailingSlash: true,
  images: { unoptimized: true },
  outputFileTracingRoot: process.cwd(),
};

function config(phase: string): NextConfig {
  if (phase !== PHASE_DEVELOPMENT_SERVER) return { ...commonConfig, output: "export" };
  if (!siteBasePath) return commonConfig;

  return {
    ...commonConfig,
    redirects() {
      return Promise.resolve([
        { source: "/", destination: `${siteBasePath}/`, basePath: false, permanent: false },
      ]);
    },
  };
}

export default config;
