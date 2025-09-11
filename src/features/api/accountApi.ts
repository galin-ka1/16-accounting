import {createAsyncThunk} from "@reduxjs/toolkit";
import type {UserRegister,ChangePasswordParams} from "../../utils/types.d.ts";
import {base_url, createToken} from "../../utils/constants.ts";


export const registerUser = createAsyncThunk(
    'user/register',
    async (user: UserRegister) => {
        const response = await fetch(`${base_url}/account/user`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(user)
            })
        if (response.status === 409) {
            throw new Error(`User ${user.login} already exists`);
        }
        if (!response.ok) {
            throw new Error(`Something went wrong: ${response.statusText}`);
        }
        const data=await response.json();
        const token=createToken(user.login, user.password);

        return {user:data, token};
    }
)

export const fetchUser = createAsyncThunk(
    'user/fetch',
    async (token: string) => {
        const response = await fetch(`${base_url}/account/login`,
            {
                method: 'POST',
                headers: {
                    'Authorization': token
                }
            })
         if (response.status === 401) {
             throw new Error(`login or password is incorrect`);
         }
        if (!response.ok) {
            throw new Error(`Something went wrong: ${response.statusText}`);
        }
        const data=await response.json()

        return {user:data, token};
    }
)
export const editProfile = createAsyncThunk(
    'user/save',
    async ({ user, token }: { user: UserRegister; token: string }) => {
        const response = await fetch(`${base_url}/account/user/${user.login}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': token,
            },
            body: JSON.stringify(user),
        });

        if (!response.ok) {
            throw new Error(`Something went wrong: ${response.statusText}`);
        }

        const data = await response.json();
        return { user: data, token };
    }
);
export const changePassword = createAsyncThunk(
    'password/change',
    async ({ login, password, newPassword, token }: ChangePasswordParams) => {
        const response = await fetch(`${base_url}/account/user/password`, {
            method: 'PATCH',
            headers: {
                'Authorization': token,
                'X-Password': '1234',
            },
             });

        if (!response.ok) {
            throw new Error(`Something went wrong: ${response.statusText}`);
        }

        const data = await response.json();
        return { user: data, token };
    }
);


