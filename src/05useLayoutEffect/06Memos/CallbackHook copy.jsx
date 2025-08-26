import { useCallback, useEffect, useState } from "react"
import {ShowIncrement} from './ShowIncrement'

export const CallbackHook = () => {
    const [counter, setCounter] = useState(10)
    
    // sirve para memorizar funciones dado que las funciones se memorizan de nuevo cuando se renderiza 
    //el componente cuando se genera de nuevo el component con valores las posicion en memoria de la fun()   
    // cambia aca tenemos una funcion memorizada que apunta al mismo valor en memoria siempre
    const increment=useCallback(
      (value) => {
            console.log('setCounter(counter+1);')
            setCounter((c)=>c+value);
      },
      [],
    )
    //disparar un efecto cuando esa funcion cambie
    //si no estuvieramos usando el useCallback que memoriza
    //increment dentro de la funcion siempre seria diferente
    //haria un loop infinito, buscaria la funcion en un espaci en memoria que cambia siempre
    //por lo cual la funcion ha cambiado y la depnedencia dispara useEffect

    useEffect(() => {

    //   increment();
    
    }, [increment])
    
    // const increment=()=>{

    //         setCounter(counter+1)
    // }  



  return (
    <>
          <h1>useCallbackHook:{counter}</h1>
          <hr />
          <ShowIncrement increment={increment}/>  
    </>
        
  )         
}
