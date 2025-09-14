import {useState} from 'react';



import {deposit, withdraw} from "../../features/account/balanceSlice.ts";
import {useAppDispatch} from "../../app/hooks.ts";
import {fetchQuote} from "../../features/api/accountApi.ts";


const Operation = () => {
    const [sum, setSum] = useState(0);
    const dispatch = useAppDispatch();

    return (
        <div>
            <button onClick={() => dispatch(withdraw(sum))}>Withdraw</button>
            <input type={'number'}
                   onChange={e => setSum(+e.target.value)}
                   value={sum}/>
            <button onClick={() => dispatch(deposit(sum))}>Deposit</button>
            <div>
                <button onClick={() => dispatch(fetchQuote())}>Get Quote</button>
            </div>

        </div>
    );
};

export default Operation;