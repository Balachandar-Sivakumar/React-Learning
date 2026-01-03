import React, { useEffect, useState,useRef } from "react";
import './main.css'
import {CreateTodo} from "./setTodo";
import { addTodo, updateTodo } from "./setTodo";

function Todo() {

    const [content, setContent] = useState('');
    const [todolist, setTodolist] = useState([]);
    const [flag, setFlag] = useState({ status: false, id: null });

    return (
        <div className="main">
            
            {/* Title */}
            <h1>To-Do List</h1>

            {/* Input and Add/Update button */}
            <div className="adder">
                <input
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Enter todo..."
                />

                <button
                    className="addTodoBtn"
                    onClick={() => {
                        // If flag.status is true, update the todo
                        // Otherwise, add a new todo
                        return flag.status
                            ? updateTodo(todolist, setTodolist, content, setContent, flag, setFlag)
                            : addTodo(todolist, setTodolist, content, setContent);
                    }}
                >
                    {flag.status ? 'Update' : 'Add'}
                </button>
            </div>

            {/* Render the list of todos */}
            <CreateTodo
                todocontent={todolist}
                setTodo={setTodolist}
                setFlag={setFlag}
                setContent={setContent}
            />
        </div>
    );
}


export default Todo;