import { useEffect, useState } from "react"
import { Message } from "./Message";


export const SimpleForm = () => {
    
    const [formState, setFormState] = useState({
            username: 'Oscar',
            email: 'Oscar@google.com',
        })
    const {username,email}=formState;
    const onInputChange=({target})=>{

        const {name,value}=target
        /* console.log(name,value); */
        setFormState({
            ...formState,
            [name]:value
        })
            
     
    }   

    useEffect(()=>{

        // console.log('useEffect called');

    },[]);
    useEffect(() => {

        // console.log('formState Changed!');

    }, [formState]);
    useEffect(() => {

        // console.log('email Changed!');

    }, [email]);
    //?cleanup y desmonte de componentes

  

  return (
    <>
        <h1>SimplfeForm</h1>
        <input 
        type="text"
        placeholder="raJSoMora"
        name="username"
        className="form-control"
        value={username}
        onChange={(event)=>onInputChange(event)}
        />
        <input 
        type="email" 
        placeholder="Oscarmora@google.com"
        name="email" 
        className="form-control"
        value={email}
        onChange={(event)=>onInputChange(event)}
         
        />{
         (username==='strider2')&& <Message/>
        }
    </>
    
  )
}
