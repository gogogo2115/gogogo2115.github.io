"use client";

import type { ReactNode } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryStreamedHydration } from "@tanstack/react-query-next-experimental";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

import { getQueryClient } from "./getQueryClient";
import { IS_DEVELOPMENT } from "@/utils/env";

type QueryStreamProviderProps = { readonly children: ReactNode };

const defaultIsOpen = false;

// QueryStreamingProvider — 스트리밍 하이드레이션 방식
// ReactQueryStreamedHydration은 @tanstack/react-query-next-experimental 패키지의 기능으로, 클라이언트 컴포넌트에서 useSuspenseQuery를 쓰면 서버에서 프리페칭 코드 없이도 SSR 중에 실행된 쿼리 결과가 HTML 스트림에 실려 클라이언트로 하이드레이션됩니다.
// 장점: 보일러플레이트 제거, loading.tsx/Suspense와 자연스럽게 결합해 점진적 스트리밍
// 단점: 패키지 이름 그대로 experimental이라 API가 바뀔 수 있고, useSuspenseQuery 사용이 사실상 전제됩니다. 또 queryFn이 서버와 클라이언트 양쪽에서 실행될 수 있으므로 fetch URL은 절대 경로여야 하고, 서버 전용 리소스(DB 직접 접근 등)를 queryFn에 넣으면 안 됩니다.
export const QueryStreamProvider = ({ children }: QueryStreamProviderProps) => {
  const queryClient = getQueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <ReactQueryStreamedHydration>{children}</ReactQueryStreamedHydration>
      {IS_DEVELOPMENT && <ReactQueryDevtools initialIsOpen={defaultIsOpen} />}
    </QueryClientProvider>
  );
};
