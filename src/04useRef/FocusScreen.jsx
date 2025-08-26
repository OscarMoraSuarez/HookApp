import { useRef } from "react";
/* un hook de React que se usa para crear una referencia mutable a un 
elemento del DOM  o a un valor que presiste a lo largo del ciclo de vida
de un componente, la referencia creada es un objeto que tiene una propiedad
.current que puede ser asignada a cualquier valor, y ese valor será persistente
durante todo el ciclo de vida del componente. Además .current, puede ser utilizada
para acceder a elementos del Dom 
Se usa para guardar informacion que no va cambiar durante el ciclod e vida del componente
y que no deseamos que dispare una nueva renderizacion
-acceder a un elementodel Dom y manipularlo directamente
-para guardar una variable mutable dentro de un componente sin que su cambio genere una nueva 
renderizacion
-para crear una variable de instancia dentro de un componente, que pueda ser compartida dentro
de diferentes funciones o metodos del componente
-en general se usa cuando necesitamos persistir informacion dentro del componente, pero
no deseamos generar una nueva renderizacion
*/


export const FocusScreen = () => {
    const inputRef = useRef();

    

    const onClick=()=>{
            
        // document.querySelector('input').focus(); 
        // document.querySelector('input').select();        
         inputRef.current.select();
    }

  return (
    <>
        <h1>Foucs Screen</h1>
        <hr />

        <input 
            ref={ inputRef }
            type="text" 
            placeholder="Nombre"
            className="form-control"
         />

        <button className="btn btn-primary mt-2" 
                onClick={onClick}>
                 SetFocus
        </button>

    </>
  )
}
