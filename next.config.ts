import withBundleAnalyzer from "@next/bundle-analyzer"
import { type NextConfig } from "next"

import { env } from "./env.mjs"
const withMDX = require("@next/mdx")()
const config: NextConfig = withMDX({
  reactStrictMode: true,
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
  rewrites: async () => [
    { source: "/healthz", destination: "/api/health" },
    { source: "/api/healthz", destination: "/api/health" },
    { source: "/health", destination: "/api/health" },
    { source: "/ping", destination: "/api/health" },
  ],
  turbopack: {
    root: process.cwd(),
  },
  experimental: {
    useTypeScriptCli: true,
    mdxRs: true, // Use Rust-based MDX compiler (faster)
  },
  devIndicators: false,
})

export default env.ANALYZE ? withBundleAnalyzer({ enabled: env.ANALYZE })(config) : config
