import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { Auth } from './useContext/globalContaxt';
// import Video from './useRef/useRef';
// import UndoAndRedo from './useRef/undoAndRedo';
// import Picture from './Components/useState';
// import { Scientist,Example, HistoryShow } from './Components/main';
// import './Components/todo.css'
// import Todo from './TofoList/main';
// import CalculatorUi from './calculator/main';
// import Grabber from './Moving and grabbing/grab';
// import Counter, { TodoApp } from './using Reducer/demo';
import MultiTodo from './dynamicTODO/main';



const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
  <App />
  {/* <Scientist/> */}
  {/* <Example/> */}
  {/* <HistoryShow/> */}
  {/* <Todo/> */}
  {/* <CalculatorUi/> */}
  {/* <Grabber/> */}
  {/* <Counter/> */}
  {/* <Auth.Provider value={{name:'bala',age:23}}> */}
     {/* <TodoApp/> */}
  {/* </Auth.Provider> */}
  {/* <Video/> */}
  {/* <UndoAndRedo/> */}
  {/* <MultiTodo/> */}
  
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
