import type { MetadataRoute } from "next";

// 'auto' | 'force-dynamic' | 'error' | 'force-static'
// auto : 기본값
// force-dynamic : 요청마다 렌더링함
// error : 정적 렌더링을 강제하고, 동적 API(cookies(), headers(), searchParams)를 쓰면 빌드 에러
// force-static : 정적 렌더링을 강제하고, cookies(), headers(), useSearchParams()가 빈 값을 반환
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/test/"],
    },
    sitemap: "https://gogogo2115.github.io/sitemap.xml",
  };
}
