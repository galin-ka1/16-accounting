import {createAsyncThunk} from "@reduxjs/toolkit";
import type {UserProfile, UserRegister} from "../../utils/types.d..ts";


export const registerUser = createAsyncThunk(
    'account/register',
    async (user: UserRegister) => {
        const response = await fetch('http://webaccounting.herokuapp.com/account/user',
            {
                method: 'POST',
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(user)
            })
        if (response.status === 409) {
            throw new Error(`User ${user.login}already exists`);
        }
        if (!response.ok) {
            throw new Error(`Something went wrong: ${response.statusText}`);
        }
        return await response.json();

    });
export const userProfile = createAsyncThunk(
    'account/login',
    async (user: UserProfile) => {
        const response = await fetch('http://webaccounting.herokuapp.com/account/login', {
            method: 'POST',
            headers: {
                "Authorization": "Basic SmF2YUZhbjoxMjM0"
            }
        })
        if (!response.ok) {
            throw new Error(`Login or password is wrong`);
        }
        return await response.json();
    });


