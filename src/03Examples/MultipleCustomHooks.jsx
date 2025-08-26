import { useFetch, useCounterCustomHook } from "../hooks"
import { Loading,Quote } from "./components";




export const MultipleCustomHooks = () => {
    const{counter,incrementar}=useCounterCustomHook(1)

    const {data,isLoading,hasError} = useFetch(`https://www.breakingbadapi.com/api/quotes/${counter}`)
    console.log({data,isLoading,hasError})
    console.log(counter)
    const{author,quote}=!!data&&data[0];
    const value=1;

    return (
        <>
            <h1 className="text-center">Breaking Bad Quotes</h1>
            <hr />
            {
                isLoading
                ? <Loading/>
                : <Quote author={author} quote={quote}/>
                
            }
            <button className="btn btn-primary" 
                    disabled={ isLoading }
                    onClick={ () => incrementar( value ) }>

                Next Quote
            </button>
     </>
                
    )
}
            

        
        

