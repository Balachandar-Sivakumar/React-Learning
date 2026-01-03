import React from "react";
import { useState } from "react";

// Component to render the list of todos
export function CreateTodo({ todocontent, setTodo, setFlag, setContent }) {
  
    return (
        <ul>
            {todocontent.map((todo, ind) => {
                return (
                    <li key={todo.id}> {/* Use unique id as key */}
                        
                        {/* Checkbox to mark todo as completed */}
                        <input
                            type="checkbox"
                            onChange={(e) => {
                                e.target.nextElementSibling.style.textDecoration = 
                                    e.target.checked ? 'line-through' : 'none';
                            }}
                        />

                        {/* Todo text */}
                        <p>{todo.con}</p>

                        {/* Edit button */}
                        <button
                            className="editBtn"
                            onClick={() => {
                                setFlag({ status: true, id: todo.id }); // Set editing state
                                setContent(todo.con);                  // Populate input field
                            }}
                        >
                            Edit
                        </button>

                        {/* Delete button */}
                        <button
                            className="deleteBtn"
                            onClick={() =>
                                setTodo(todocontent.filter(content => content.id !== todo.id))
                            }
                        >
                            Delete
                        </button>
                    </li>
                );
            })}
        </ul>
    );
}

function idGen(){
    return 	Math.floor(Math.random() * 9999) 
}

export function addTodo(list,setLIst,cont,setContent){
        setLIst([...list,{con:cont,id:idGen()}])
        setContent('')
}

export function updateTodo(list, setlist, cont, setCont, flag, setFlag){

    setlist(()=> list.map(l => l.id == flag.id ? {...l,con:cont}:l))
    setCont('')
    setFlag({status:false,id:null})

}



