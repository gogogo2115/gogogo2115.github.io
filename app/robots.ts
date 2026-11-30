import type { MetadataRoute } from "next";

// 'auto' | 'force-dynamic' | 'error' | 'force-static'
// 페이지가 정적이라는 것을 명시적으로 선언
// export const dynamic = "force-static";

// // ISR을 사용하여 일정 시간(초)마다 재생성하도록 설정
// export const revalidate = 6000;

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/test/"],
    },
    // sitemap: "https://acme.com/sitemap.xml",
  };
}
