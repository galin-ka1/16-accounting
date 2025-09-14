import { configureStore } from "@reduxjs/toolkit";
import user from "../features/user/userSlice";
import token from "../features/token/tokenSlice";
import { accountApi } from "../features/api/accountApi.ts"; // <-- Импортируешь сюда
import type { UserProfile } from "../utils/types";
import balanceSlice from "../features/account/balanceSlice.ts";
import quoteSlice from "../features/quote/quoteSlice.ts";

export const store = configureStore({
    reducer: {
        balance: balanceSlice,
        quote: quoteSlice,
        user,
        token,
        [accountApi.reducerPath]: accountApi.reducer, // <-- Добавляешь reducer
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(accountApi.middleware), // <-- Добавляешь middleware
    preloadedState: JSON.parse(localStorage.getItem("state") || "{}") as {
        user: UserProfile;
        token: string;
    },
});

// Сохраняет store в localStorage при каждом изменении
store.subscribe(() =>
    localStorage.setItem("state", JSON.stringify(store.getState()))
);

// Типы
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;




