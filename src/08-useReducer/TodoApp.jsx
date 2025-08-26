import { TodoAdd } from "./TodoAdd";
import { TodoList } from "./TodoList";
import {useTodo} from'../hooks/useTodo';



export const TodoApp = () => {

    const { todos, handleNewTodo, handleDeleteTodo, handleTooggleTodo,getDoneTodos,getTodoslength }=useTodo();
    
    return (
        <>
            <h1 className="m-3">{getTodoslength()},<small>Pendientes {getDoneTodos()}</small></h1>
            <hr />
            <div className="row">
        
                <TodoList todos={todos} onDeleteTodo={ handleDeleteTodo} onToggleTodo={ handleTooggleTodo}/>
                
                <div className="col-5 mr-2">
                    <h4>Agregar Todo</h4>
                    <hr />
                   <TodoAdd onNewTodo={handleNewTodo}/>
                </div>
            </div>


        </>
    )
}
