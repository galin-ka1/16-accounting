import { useState } from "react";
import { useFetchUserMutation } from "../../features/api/accountApi.ts";
import { useAppDispatch } from "../../app/hooks.ts";
import { setToken } from "../../features/token/tokenSlice.ts";
import { setUser } from "../../features/user/userSlice.ts";
import { createToken } from "../../utils/constants.ts";

const SignIn = () => {
    const [login, setLogin] = useState('');
    const [password, setPassword] = useState('');
    const [fetchUser, { isLoading, error }] = useFetchUserMutation();
    const dispatch = useAppDispatch();

    const handleClickSignIn = async () => {
        try {
            const token = createToken(login, password);
            const result = await fetchUser(token).unwrap();

            // Сохраняем токен и пользователя в store
            dispatch(setToken(result.token));
            dispatch(setUser(result.user));

            // Можно очистить поля или перейти дальше
        } catch (err) {
            alert("Login failed. Please check your credentials.");
            console.error(err);
        }
    };

    const handleClickClear = () => {
        setPassword("");
        setLogin("");
    };

    return (
        <div>
            <label>Login:
                <input
                    type="text"
                    onChange={e => setLogin(e.target.value)}
                    value={login}
                    disabled={isLoading}
                />
            </label>
            <label>Password:
                <input
                    type="password"
                    onChange={e => setPassword(e.target.value)}
                    value={password}
                    disabled={isLoading}
                />
            </label>
            <button onClick={handleClickSignIn} disabled={isLoading}>
                {isLoading ? 'Signing In...' : 'Sign In'}
            </button>
            <button onClick={handleClickClear} disabled={isLoading}>Clear</button>
            {error && <p style={{color: 'red'}}>Error signing in</p>}
        </div>
    );
};

export default SignIn;

