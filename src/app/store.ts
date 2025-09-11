import { configureStore } from "@reduxjs/toolkit";
import user from "../features/user/userSlice";
import token from "../features/token/tokenSlice";
import password from "../features/password/PasswordSlice.ts";

export const store = configureStore({
    reducer: {
        user,
        token,
        password
    },
   });

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;



