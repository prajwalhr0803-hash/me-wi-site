import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@prajwalraopersonal/my-ui"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
      },
    },
  },
};

export default nextConfig;
