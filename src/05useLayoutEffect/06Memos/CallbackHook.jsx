import { useCallback, useEffect, useState } from "react"
import {ShowIncrement} from './ShowIncrement'

export const CallbackHook = () => {
    const [counter, setCounter] = useState(10)
    
  /* cada que el componente se vuelve a dibujar la funcion es diferente, está ubicada en una posicion
  en memoria diferente, por lo cual la propiedad incrementFather es diferente y no puede memorizar el 
  componente porque cuando cambia el estado se aputa la funcion en una posicion diferente en memoria
  por eso no lo puede evaluar useCallback memoriza funciones, lo que regresa es una funcion que yo puedo
  ejecutar pero esa funcion memorizada solo se procesa de nuevo cuando algo cambie, la funcion memorizada 
  apunta siempre al mismo valor en memoria la funcion se  dibuja una unica vez, y el counter para el sigue siendo 
  el mismo valor original que es 10 y se manda a llamar una vez y será 11, el valor siempre es once*/
    const increment=useCallback(
      (value) => {
            console.log('setCounter(counter+1);')
            setCounter((c)=>c+value);
      },
      [],
    )
  /*
  //Al no memorizar esta funcion el use Effect provocará un ciclo infinito dadoq ue la funcion siempre cambia 
  useEffect(() => {
    incrementFather();
  }, [incrementFather]) */

  /* const incrementFather=()=>{
      setCounter(counter+1);
  } */


  return (
    <>
          <h1>useCallbackHook:{counter}</h1>
          <hr />
          <ShowIncrement increment={increment}/>  
    </>
        
  )         
}
