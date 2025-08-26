import { useEffect, useReducer } from "react";
import { todoReducer } from "../08-useReducer/todoReducer";

export const useTodo = () => {
    const init=()=>{

     return JSON.parse(localStorage.getItem('todos'))||[];

    }

    const initialState=[];

    const [todos, dispatch] = useReducer(todoReducer,initialState,init);

    useEffect(() => {
      
     localStorage.setItem('todos',JSON.stringify(todos));   
     
    }, [todos])
    
    const handleNewTodo=(todo)=>{

        dispatch({
            type: '[TODO] add todo',
            payload: todo
        });
    }

    const handleDeleteTodo =(id)=>{
        console.log(id);
         dispatch({
            type: '[TODO] remove todo',
            payload: id
        }) 
    }

    const handleTooggleTodo=(id)=>{

        dispatch({
            type: '[TODO] tooggle todo',
            payload: id
        })

    }
    const getDoneTodos=()=>{

    const pending=todos.filter(todo=>todo.done===false).length;
    return pending;
    
    }
    const getTodoslength=()=>{

     return todos.length;   

    }

    

  return {
    todos,
    handleNewTodo,
    handleDeleteTodo,
    handleTooggleTodo,
    getDoneTodos,
    getTodoslength

  }
}
