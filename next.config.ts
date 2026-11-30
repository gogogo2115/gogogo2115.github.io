import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: "export", // 빌드 결과 out/ 폴더에 정적 파일로 생성
  images: { unoptimized: true }, // GitHub Pages는 이미지 최적화 서버가 없음
  trailingSlash: true,

  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
      "*.svg": { condition: { not: { query: /[?&]url(?=&|$)/ } }, loaders: ["@svgr/webpack"], as: "*.js" },
    },
  },
};

export default nextConfig;
