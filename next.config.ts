import type { NextConfig } from "next";

const config: NextConfig = {
  transpilePackages: ["@flatpay-dk/portal-ui"],
  typedRoutes: true,
};

export default config;
