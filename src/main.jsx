import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from "react-router-dom";
// import { CallbackHook } from './06Memos/CallbackHook';
// import { Memorize } from './06Memos/Memorize'
import { Inmutabilidad } from "./00Inmutabilidad/Inmutabilidad";
// import { CounterCustomHook } from "./01useState/CounterCustomHook";
// import { CounterApp } from "./01useState/counterApp";
// import { SimpleForm } from "./02UseEffect/simpleForm";
// import { FormCustomHook } from "./02UseEffect/FormCustomHook";
import { MultipleCustomHooks } from "./03Examples/MultipleCustomHooks";
// import { UseRef } from "./04useRef/UseRef";
// import { FocusScreen } from './04useRef/FocusScreen'
// import { Layout } from './05useLayoutEffect/Layout'
// import { Memorize } from "./06Memos/Memorize";
// import { MemoHook } from "./06Memos/MemoHook";
// import { CallbackHook } from "./06Memos/CallbackHook";
// import { Padre  } from "./07tarea-memo/Padre";
import "./08-useReducer/introReducer";
import { TodoApp } from "./08-useReducer/TodoApp";
// import { MainApp } from './09-useContext/MainApp';

import './index.css'

 ReactDOM.createRoot(document.getElementById('root')).render(
   // <React.StrictMode>
   <BrowserRouter>
   <TodoApp/> 
   </BrowserRouter>
   //  </React.StrictMode> 
 )
