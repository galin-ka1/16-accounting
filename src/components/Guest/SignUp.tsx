import { useState } from 'react';
import { useAppDispatch } from "../../app/hooks.ts";
import { registerUser } from "../../features/api/accountApi.ts";

const SignUp = () => {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [login, setLogin] = useState('');
    const [password, setPassword] = useState('');
    const dispatch = useAppDispatch();

    const handleClickSignIn = () => {
        dispatch(registerUser({
            firstName,
            lastName,
            login,
            password
        }));
    };

    return (
        <div>
            <label>
                First Name:
                <input
                    type="text"
                    onChange={e => setFirstName(e.target.value)}
                    value={firstName}
                />
            </label>

            <label>
                Last Name:
                <input
                    type="text"
                    onChange={e => setLastName(e.target.value)}
                    value={lastName}
                />
            </label>

            <label>
                Login:
                <input
                    type="text"
                    onChange={e => setLogin(e.target.value)}
                    value={login}
                />
            </label>

            <label>
                Password:
                <input
                    type="password"
                    onChange={e => setPassword(e.target.value)}
                    value={password}
                />
            </label>

            <button onClick={handleClickSignIn}>Sign Up</button>
        </div>
    );
};

export default SignUp;
