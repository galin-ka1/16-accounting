import { createSlice } from '@reduxjs/toolkit';
import { accountApi } from '../api/accountApi';

export const tokenSlice = createSlice({
    name: 'token',
    initialState: '',
    reducers: {
        setToken: (_state, action) => action.payload,
        clearToken: () => ''
    },
    extraReducers: (builder) => {
        builder
            // Слушаем registerUser
            .addMatcher(
                accountApi.endpoints.registerUser.matchFulfilled,
                (_state, action) => action.payload.token
            )

            // Слушаем fetchUser (логин)
            .addMatcher(
                accountApi.endpoints.fetchUser.matchFulfilled,
                (_state, action) => action.payload.token
            )

            // Слушаем changePassword
            .addMatcher(
                accountApi.endpoints.changePassword.matchFulfilled,
                (_state, action) => action.payload.token
            );
    }
});

export const { setToken, clearToken } = tokenSlice.actions;
export default tokenSlice.reducer;
