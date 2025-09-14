import { useState } from "react";
import { useAppDispatch } from "../../app/hooks.ts";
import { setToken } from "../../features/token/tokenSlice.ts";
import { useChangePasswordMutation } from "../../features/api/accountApi.ts";

interface ChangePasswordProps {
    close: () => void;
}

const ChangePassword = ({ close }: ChangePasswordProps) => {
    const [oldPassword, setOldPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const dispatch = useAppDispatch();
    const [changePassword, { isLoading, error }] = useChangePasswordMutation();

    const handleClickSave = async () => {
        if (newPassword !== confirmPassword) {
            alert("New password does not match confirmation.");
            return;
        }

        try {
            const result = await changePassword({ oldPassword, newPassword }).unwrap();
            dispatch(setToken(result.token));
            close();
        } catch (err) {
            alert("Failed to change password.");
            console.error(err);
        }
    };

    const handleClickClear = () => {
        setNewPassword("");
        setOldPassword("");
        setConfirmPassword("");
    };

    return (
        <div>
            <label>Old password:
                <input
                    type="password"
                    onChange={e => setOldPassword(e.target.value)}
                    value={oldPassword}
                />
            </label>
            <label>New password:
                <input
                    type="password"
                    onChange={e => setNewPassword(e.target.value)}
                    value={newPassword}
                />
            </label>
            <label>Confirm password:
                <input
                    type="password"
                    onChange={e => setConfirmPassword(e.target.value)}
                    value={confirmPassword}
                />
            </label>

            <button onClick={handleClickSave} disabled={isLoading}>
                Save and Close
            </button>
            <button onClick={close}>Close without Save</button>
            <button onClick={handleClickClear}>Clear</button>

            {error && <p style={{ color: 'red' }}>Error: {String(error)}</p>}
        </div>
    );
};

export default ChangePassword;

