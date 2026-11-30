import type { Action, ThunkAction } from "@reduxjs/toolkit";
import { configureStore } from "@reduxjs/toolkit";

import { rootReducer } from "./rootReducer";

// 서버에서 요청 간에 상태가 섞이지 않도록 전역 스토어 대신 요청마다 새 스토어를 생성합니다.
export const makeStore = () => {
  return configureStore({
    reducer: rootReducer,
  });
};

// export type RootState = ReturnType<AppStore["getState"]>;
export type RootState = ReturnType<typeof rootReducer>;

export type AppStore = ReturnType<typeof makeStore>;
export type AppDispatch = AppStore["dispatch"];
export type AppThunk<ThunkReturnType = void> = ThunkAction<ThunkReturnType, RootState, unknown, Action>;
