import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../../app/hooks.ts";
import { editProfile } from "../../features/api/accountApi.ts";

interface EditProfileProps {
    close: () => void;
}

const EditProfile = ({ close }: EditProfileProps) => {
    const [firstName, setFirstName] = useState(user?.firstName || '');
    const [lastName, setLastName] = useState(user?.lastName || '');
    const dispatch = useAppDispatch();

    const { user, token } = useAppSelector(state => state.token);

    const handleClickSaveAndClose = () => {
        if (!user?.login || !token) return;

        dispatch(editProfile({
            user: {
                ...user,
                firstName,
                lastName
            },
            token
        }));

        close();
    };

    const handleClickClear = () => {
        setFirstName('');
        setLastName('');
    };

    const handleClickClose = () => {
        close();
    };

    return (
        <div>
            <label>FirstName:</label>
            <input
                type="text"
                onChange={event => setFirstName(event.target.value)}
                value={firstName}
            />
            <label>LastName:</label>
            <input
                type="text"
                onChange={event => setLastName(event.target.value)}
                value={lastName}
            />
            <button onClick={handleClickSaveAndClose}>Save and Close</button>
            <button onClick={handleClickClose}>Close without Save</button>
            <button onClick={handleClickClear}>Clear</button>
        </div>
    );
};

export default EditProfile;
