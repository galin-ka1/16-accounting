import { useState } from "react";
import { useRegisterUserMutation } from "../../features/api/accountApi.ts";
import { useAppDispatch } from "../../app/hooks.ts";
import { setToken } from "../../features/token/tokenSlice.ts";
import { setUser } from "../../features/user/userSlice.ts";

const SignUp = () => {
    const [login, setLogin] = useState('');
    const [password, setPassword] = useState('');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');

    const [registerUser, { isLoading, error }] = useRegisterUserMutation();
    const dispatch = useAppDispatch();

    const handleClickSignUp = async () => {
        try {
            const result = await registerUser({ login, password, firstName, lastName }).unwrap();

            dispatch(setToken(result.token));
            dispatch(setUser(result.user));

            // Очистка полей (если надо)
            setLogin('');
            setPassword('');
            setFirstName('');
            setLastName('');
        } catch (err) {
            alert("Registration failed.");
            console.error(err);
        }
    };

    const handleClickClear = () => {
        setPassword('');
        setLogin('');
        setFirstName('');
        setLastName('');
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
            <label>FirstName:
                <input
                    type="text"
                    onChange={e => setFirstName(e.target.value)}
                    value={firstName}
                    disabled={isLoading}
                />
            </label>
            <label>LastName:
                <input
                    type="text"
                    onChange={e => setLastName(e.target.value)}
                    value={lastName}
                    disabled={isLoading}
                />
            </label>
            <button onClick={handleClickSignUp} disabled={isLoading}>
                {isLoading ? 'Signing Up...' : 'Sign Up'}
            </button>
            <button onClick={handleClickClear} disabled={isLoading}>
                Clear
            </button>
            {error && <p style={{ color: 'red' }}>Error during registration</p>}
        </div>
    );
};

export default SignUp;
