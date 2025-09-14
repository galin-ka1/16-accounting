import Balance from "./Balance.tsx";
import Operation from "./Operation.tsx";
import {clearUser} from "../../features/user/userSlice.ts";
import {clearToken} from "../../features/token/tokenSlice.ts";
import {useAppDispatch} from "../../app/hooks.ts";

const Bank = ({ close }: { close: () => void }) => {
    const dispatch = useAppDispatch();

    const handleClickLogOut = () => {
        dispatch(clearToken());
        dispatch(clearUser());
    };

    return (
        <div>
            <Balance />
            <button onClick={handleClickLogOut}>LogOut</button>
            <Operation />
            <button onClick={close}>Back</button> {/* Кнопка для возврата */}
        </div>
    );
};

export default Bank;
