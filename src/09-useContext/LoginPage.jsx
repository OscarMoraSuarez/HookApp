import React, { useContext } from 'react'
import { UserContext } from './Context/UserContext';

export const LoginPage = () => {
    const {user,setUser}=useContext(UserContext);
    /* si hay otro UserContext de otro componente react toma el primero que encuentra de forma ascendente 
    en  el contexto*/
    console.log(user);
    return (
        <>
            <h1>LoginPage</h1>
            <hr />
            <pre>
                {JSON.stringify(user,null,3)}
            </pre>
            <button 
            className='btn btn-primary'
            onClick={()=>setUser({
                id:123,
                name:'Oscar',
                email:'oscar@google.com'
            })}>
                Set User
            </button>
        </>
    )
}
