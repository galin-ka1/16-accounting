import { useState } from "react";
import { useUpdateUserMutation } from "../../features/api/accountApi.ts";

interface EditProfileProps {
    close: () => void;
}

const EditProfile = ({ close }: EditProfileProps) => {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');

    const [updateUser, { isLoading, error }] = useUpdateUserMutation();

    const handleClickSave = async () => {
        try {
            await updateUser({ firstName, lastName } as any).unwrap();
            close();
        } catch (err) {
            alert("Failed to update profile.");
            console.error(err);
        }
    };

    const handleClickClear = () => {
        setFirstName("");
        setLastName("");
    };

    return (
        <div>
            <label>FirstName:
                <input
                    type="text"
                    value={firstName}
                    onChange={e => setFirstName(e.target.value)}
                />
            </label>
            <label>LastName:
                <input
                    type="text"
                    value={lastName}
                    onChange={e => setLastName(e.target.value)}
                />
            </label>
            <button onClick={handleClickSave} disabled={isLoading}>Save and Close</button>
            <button onClick={close}>Close without Save</button>
            <button onClick={handleClickClear}>Clear</button>
            {error && <p style={{ color: 'red' }}>Error updating profile</p>}
        </div>
    );
};

export default EditProfile;

