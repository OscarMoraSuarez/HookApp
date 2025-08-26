import { useState } from "react";
import { UserContext } from "./UserContext";
/* Lo que diferencia a los high order componentes de los componentes tradicionales es que 
en las properties  ademas de tener props como datos que le enviamos, nombre edad, titulo mensaje etc
se reciben tambien los children o los hijos que el componente va a tener,este componente de primer orden
debe envolver el punto mas alto de la app para poder compartir a sus hijos es decir MainApp component
toda la informacion dentro del value del conntextPovider será vista por los componentes y estos la pueden 
obtener usando useContext*/
/* const user={
    id:123,
    name:'Oscar Mora',
    email:'oscar@google.com'
} */
export const UserProvider = ({children}) => {
    const [user, setUser] = useState();
    

        

    

  return (
      <UserContext.Provider value={{user,setUser}}>
        {children}
      </UserContext.Provider>
  )
}
