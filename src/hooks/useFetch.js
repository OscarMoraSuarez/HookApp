import { useEffect, useState } from "react";



export const useFetch = (url) => {
  
  const [state, setState] = useState({

    data:null,
    isLoading:true,
    hasError:null

  })
   
  const getFetch = async () => {
    setState({
      ...state,
      isLoading:true
    })
    const resp = await fetch(url);
    const data = await resp.json();
    setState({
      data:data,
      isLoading:false,
      hasError:null
    });
  }
  //cada que cambie el url el use Effect se dispara, si el url es el mismo, no hace nada 
   //useEffct solo recibe una funcion pura y no trabaja con promesas, no se puede usar await 
   //dentro del useEffect
  useEffect(() => {
    
    getFetch();
   
  },[url])
  
  return {
  data:state.data,
  isLoading:state.isLoading,
  hasError:state.hasError,
    

  }
}
