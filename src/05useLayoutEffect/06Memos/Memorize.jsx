import { useState } from 'react';
import { useCounterCustomHook } from '../hooks/useCounterCustomHook';
import { Small } from './Small';


export const Memorize = () => {

    const { counter, incrementar } = useCounterCustomHook(10);
    const [show, setShow] = useState(true);

    return (
        <>
            <h1>Counter: <Small value={counter} /> </h1>
            <hr />
            <button
                className="btn btn-dark ml-1"
                onClick={() =>incrementar()}
                >
               +1 
            </button>
            <button
                className='btn btn-outline-primary ml-1'
                onClick={()=>setShow(!show)}
            >
                Show/Hide {JSON.stringify(show)};
            </button>
        </>

    )
}
