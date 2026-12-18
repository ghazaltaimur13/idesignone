import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  webpack: (config, { isServer }) => {
    // Process CSS files with @tailwindcss/webpack for standalone builds
    config.module.rules.push({
      test: /\.css$/,
      use: ["@tailwindcss/webpack"],
    });

    return config;
  },
};

export default nextConfig;
