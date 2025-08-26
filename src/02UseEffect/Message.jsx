import { useEffect, useState } from "react"



export const Message = () => {

  const [coords, setCoords] = useState({x:0,y:0});  

  //?cleanup y desmonte de componentes
  useEffect(() => {
    const onMouseMove=({x,y})=>{

      // const coords={x,y}
      setCoords({x,y});
       console.log(coords); 

    }
    window.addEventListener('mousemove',onMouseMove);
    //? si no hay un unmount del retorno estaremos intentando actualizar el estado de un componente
    //? esto marcaria un error en versiones anteriores a react18
     return () => {
    window.removeEventListener('mousemove',onMouseMove);
    } 
  }, [])
  
  return (
    <>
        <h3>Usuario ya existe</h3>
        {JSON.stringify(coords)}
        //?muestra las coordenadas como texto
    </>
  )
}
