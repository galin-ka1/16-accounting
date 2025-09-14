import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { UserData, UserRegister } from '../../utils/types';
import { base_url, createToken } from '../../utils/constants';
import type { RootState } from '../../app/store';
import {createAsyncThunk} from "@reduxjs/toolkit";


export const accountApi = createApi({
    reducerPath: 'accountApi',
    baseQuery: fetchBaseQuery({
        baseUrl: base_url,
        prepareHeaders: (headers, { getState }) => {
            const state = getState() as RootState;
            const token = state.token;
            if (token) {
                headers.set('Authorization', token);
            }
            return headers;
        }
    }),
    endpoints: (builder) => ({
        // Регистрация пользователя
        registerUser: builder.mutation<{ user: UserData; token: string }, UserRegister>({
            query: (user) => ({
                url: `/account/user`,
                method: 'POST',
                body: user,
                headers: {
                    'Content-Type': 'application/json'
                }
            }),
            transformResponse: (response: UserData, _meta, arg) => {
                const token = createToken(arg.login, arg.password);
                return { user: response, token };
            }
        }),

        // Авторизация (логин)
        fetchUser: builder.mutation<{ user: UserData; token: string }, string>({
            query: (token) => ({
                url: `/account/login`,
                method: 'POST',
                headers: {
                    Authorization: token
                }
            }),
            transformResponse: (response: UserData, _meta, token) => {
                return { user: response, token };
            }
        }),

        // Обновление пользователя
        updateUser: builder.mutation<UserData, UserData>({
            query: (user) => ({
                url: `/account/user/${user.login}`,
                method: 'PATCH',
                body: user,
                headers: {
                    'Content-Type': 'application/json'
                }
            }),
            transformResponse: (response: { firstName: string; lastName: string }) => {
                return {
                    firstName: response.firstName,
                    lastName: response.lastName
                } as UserData;
            }
        }),

        // Смена пароля
        changePassword: builder.mutation<{ token: string }, { oldPassword: string; newPassword: string }>({
            async queryFn({ oldPassword, newPassword }, _queryApi, _extraOptions, baseQuery) {
                const state = _queryApi.getState() as RootState;
                const login = state.user.login;
                const oldToken = createToken(login, oldPassword);

                const result = await baseQuery({
                    url: `/account/password`,
                    method: 'PATCH',
                    headers: {
                        Authorization: oldToken,
                        'X-Password': '1234'
                    }
                });

                if (result.error) {
                    return { error: result.error };
                }

                const newToken = createToken(login, newPassword);
                return { data: { token: newToken } };
            }
        })
    })
});
export const {
    useRegisterUserMutation,
    useFetchUserMutation,
    useUpdateUserMutation,
    useChangePasswordMutation
} = accountApi;

export const fetchQuote = createAsyncThunk(
    'quote/fetch',
    async () => {
        const response = await fetch('https://api.gameofthronesquotes.xyz/v1/random')
        const data = await response.json()
        return data.sentence
    }
)
