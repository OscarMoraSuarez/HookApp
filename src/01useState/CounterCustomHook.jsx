import { useCounterCustomHook } from '../hooks/useCounterCustomHook';

export const CounterCustomHook = () => {
    const {counter,incrementar,decrementar,reset}=useCounterCustomHook()
    const value=10

  return (
    <>
        <h1 className="text-center text-success">CounterCustomHook</h1> 
        <hr />
        <h1 className='text-center'>{counter}</h1>
        <hr />
        <button className='btn btn-success mr-1' onClick={()=>incrementar(value)}>+</button>
          <button className='btn btn-danger mr-1' onClick={() => decrementar(value)}>-</button>
          <button className='btn btn-info mr-1' onClick={ reset}>reset</button>

    </>
  )
}
