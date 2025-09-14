import { useState } from "react";
import ProfileData from "./ProfileData.tsx";
import UpdateData from "./UpdateData.tsx";
import { useAppDispatch } from "../../app/hooks.ts";
import { clearToken } from "../../features/token/tokenSlice.ts";
import { clearUser } from "../../features/user/userSlice.ts";
import Bank from "../Bank";

const Profile = () => {
    const dispatch = useAppDispatch();
    const [showBank, setShowBank] = useState(false);

    const handleClickLogOut = () => {
        dispatch(clearToken());
        dispatch(clearUser());
    };

    return (
        <div>
            {showBank ? (

                <Bank close={() => setShowBank(false)} />
            ) : (

                <>
                    <ProfileData />

                    <button onClick={handleClickLogOut}>LogOut</button>

                    <UpdateData />

                    <button onClick={() => setShowBank(true)}>Bank</button>
                </>
            )}
        </div>
    );
};

export default Profile;

