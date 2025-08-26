import { useState } from 'react';


export const useCounterCustomHook = (initialValue=10) => {
    const [counter, setCounter] = useState(initialValue)
    const incrementar=(value=1)=>{

        setCounter(counter+value)

    }
    const decrementar = (value = 1) => {
        if(counter===0)return;
        setCounter(counter-value)


    }
    const reset = () => {
        setCounter(initialValue)
        // console.log(counter)
    }

  return{
    counter,
    incrementar,
    decrementar,
    reset
    } 
}
