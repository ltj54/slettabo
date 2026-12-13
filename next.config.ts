import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

const basePath = "/slettabo";

const config = (phase: string): NextConfig => ({
  agentRules: false,
  devIndicators: false,
  experimental: { agentUpgrade: false },
  ...(phase === PHASE_DEVELOPMENT_SERVER
    ? {
        redirects() {
          return Promise.resolve([
            {
              source: "/",
              destination: `${basePath}/`,
              basePath: false,
              permanent: false,
            },
          ]);
        },
      }
    : { output: "export" }),
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  outputFileTracingRoot: process.cwd(),
});

export default config;
