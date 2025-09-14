import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { UserData, UserProfile } from '../../utils/types';
import { accountApi } from '../api/accountApi';

// Начальное состояние: пустой пользователь
const initialState: UserProfile = {
    login: '',
    firstName: '',
    lastName: '',
    roles: [],
};

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        // Очистка пользователя (например, при выходе)
        clearUser: () => initialState,

        // Ручная установка пользователя
        setUser: (_state, action: PayloadAction<UserProfile>) => action.payload,
    },
    extraReducers: (builder) => {
        builder
            // После успешной регистрации
            .addMatcher(
                accountApi.endpoints.registerUser.matchFulfilled,
                (_state, action: PayloadAction<{ user: UserData; token: string }>) => ({
                    ...action.payload.user,
                    roles: [], // по умолчанию, если сервер не возвращает
                })
            )

            // После успешной авторизации (логина)
            .addMatcher(
                accountApi.endpoints.fetchUser.matchFulfilled,
                (_state, action: PayloadAction<{ user: UserData; token: string }>) => ({
                    ...action.payload.user,
                    roles: [], // тоже можно заменить, если сервер возвращает роли
                })
            )

            // После обновления профиля
            .addMatcher(
                accountApi.endpoints.updateUser.matchFulfilled,
                (state, action: PayloadAction<UserData>) => {
                    state.firstName = action.payload.firstName;
                    state.lastName = action.payload.lastName;
                    // state.login = action.payload.login; // можно, если разрешено менять логин
                }
            );
    },
});

export const { clearUser, setUser } = userSlice.actions;
export default userSlice.reducer;


