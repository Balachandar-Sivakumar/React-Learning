import React from "react";
import { useReducer,useState,useContext } from "react";
import { Auth } from "../useContext/globalContaxt";



export default function Counter(){

    // useReducer is used instead of useState

    const [count, setCount] = useReducer(setter, 0);

 
    // action -> value passed from setCount()
    function setter(count, action) {

        // If action is 1, increment count
        if (action === 1) {
            return count + 1;
        } 
        // Else decrement count
        else {
            return count - 1;
        }
    }

    return (
        <>
            {/* Increment button */}
            <button onClick={() => setCount(1)}>+</button>

            {/* Decrement button */}
            <button onClick={() => setCount(0)}>-</button>

            {/* Display current count */}
            <p>{count}</p>
        </>
    );
}


// Reducer function (handles state logic)
function todoReducer(state, action) {

  switch (action.type) {

    case "ADD":
      return [...state, { id: Date.now(), text: action.payload }];

    case "DELETE":
      return state.filter(todo => todo.id !== action.payload);

    default:
      return state;
  }
}

export function TodoApp() {

    const user = useContext(Auth)
    console.log(user)

  const [todos, dispatch] = useReducer(todoReducer, []);

 
  const [input, setInput] = useState("");

  return (
    <div>
      <h2>Todo App</h2>

     
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter todo"
      />

     
      <button
        onClick={() => {
          dispatch({ type: "ADD", payload: input });
          setInput("");
        }}
      >
        Add
      </button>

    
      <ul>
        {todos.map(todo => (
          <li key={todo.id}>
            {todo.text}
            <button onClick={() => dispatch({ type: "DELETE", payload: todo.id })}>
              X
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

