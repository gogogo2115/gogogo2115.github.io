import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: "export",
  // images: { unoptimized: true },

  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
      "*.svg": { condition: { not: { query: /[?&]url(?=&|$)/ } }, loaders: ["@svgr/webpack"], as: "*.js" },
    },
  },
};

export default nextConfig;
