import {useState} from "react";
import EditProfile from "./EditProfile.tsx";
import {UpdateMode} from "../../utils/constants.ts";
import {useAppDispatch, useAppSelector} from "../../app/hooks.ts";
import {changePassword} from "../../features/api/accountApi.ts";


const UpdateData = () => {

    const [updateMode, setUpdateMode] = useState(UpdateMode.DEFAULT);

    const [password, setPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [login, setLogin] = useState('');
    const dispatch = useAppDispatch();
    const token = useAppSelector(state => state.token);

    const handleClickChangePassword = () => {
        dispatch(changePassword(login, password));


    }
   }

    switch (updateMode) {
        case UpdateMode.EDIT_PROFILE:
            return <EditProfile close={() => setUpdateMode(UpdateMode.DEFAULT)} />;
        case UpdateMode.CHANGE_PASSWORD:
    }
    return (
        <div>
            <button onClick={()=> setUpdateMode(UpdateMode.EDIT_PROFILE)}>Edit Profile</button>
          <button onClick={()=> setUpdateMode(UpdateMode.CHANGE_PASSWORD)}>Edit Password</button>
        </div>
    );
};

export default UpdateData;