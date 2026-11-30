"use client";

import type { ReactNode } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

import { getQueryClient } from "./getQueryClient";
import { IS_DEVELOPMENT } from "@/utils/env";

type QueryPrefetchProviderProps = { readonly children: ReactNode };

const defaultIsOpen = false;

// QueryPrefetchingProvider — 수동 프리페칭 방식
// 앞서 설명드린 표준 패턴입니다. 서버 컴포넌트에서 prefetchQuery로 데이터를 미리 받고, HydrationBoundary + dehydrate로 클라이언트에 넘깁니다.
// 장점: 안정적(정식 API), 어떤 데이터를 서버에서 받을지 명시적으로 제어
// 단점: 라우트마다 프리페칭 보일러플레이트가 반복되고, 쿼리 키/함수를 서버·클라이언트 양쪽에서 관리해야 함
export const QueryPrefetchProvider = ({ children }: QueryPrefetchProviderProps) => {
  const queryClient = getQueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      {IS_DEVELOPMENT && <ReactQueryDevtools initialIsOpen={defaultIsOpen} />}
    </QueryClientProvider>
  );
};
