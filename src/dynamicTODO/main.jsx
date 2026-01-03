import React, { useEffect, useState } from "react";
import Template from "./todoModel";
import { PopUpModel } from "./mainJs";
import ShowDelete from "./modelShowDeleteList";
import ShowUpdate from "./modelShowUpdateList";
import View from "./viewModel";
import Delete from "./modelDelete";
import { setTodoList } from "./setTodoList";
import Form from "./form";
import "./style.css";

function MultiTodo() {
    
    const [todos, setTodo] = useState(() => setTodoList());

    useEffect(() => {
        localStorage.setItem("todoList", JSON.stringify(todos));
    }, [todos]);

    const [activeTodo, setActiveTodo] = useState(null);
    const [formData, setFormData] = useState({
        image: null,
        title: "",
        description: "",
        priority: "",
        status: "",
        important: false,
    });

    const [action, setAction] = useState(null);
    const [popUp, setPopUp] = useState({ status: false, message: "" });
    const [error, setError] = useState({});

    return (
        <div className="min-h-screen bg-gradient-to-r from-blue-500 via-cyan-400 to-indigo-500 md:w-full">
            <h1 className="text-center py-8 text-white text-5xl font-bold">
                Dynamic todo
            </h1>

            {/* controllers */}
            <section className="flex justify-between px-20 py-12">
                {/* drop down for todo */}
                <div className="flex flex-col">
                    <select
                        value={activeTodo ?? ""}
                        onChange={(e) => {
                            // set active todo
                            setActiveTodo(Number(e.target.value));
                            if (action) setAction(null);
                        }}
                        className="rounded-lg outline-none px-3"
                    >
                        <option value="" selected>
                            Select todo
                        </option>
                        {/* adding todo options */}
                        {todos.map((todo, index) => (
                            <option value={todo.id}>Todo-{index + 1}</option>
                        ))}
                    </select>

                    {error === "selectTodoError" && (
                        <span className="absolute top-24 left-48 bg-white p-3  rounded-lg text-red-500">
                            Please select the Todo
                        </span>
                    )}
                </div>

                <div className="flex gap-5">
                    <button
                        className="bg-white px-3 py-full rounded-lg hover:scale-110 transition duration-300 active:bg-black"
                        onClick={() => {
                            if (activeTodo) {
                                setAction("add");
                            } else {
                                setError("selectTodoError");
                                setTimeout(() => {
                                    setError({});
                                }, 2000);
                            }
                        }}
                    >
                        Add
                    </button>
                </div>
                <div className="flex relative">
                    <button
                        className=" bg-gradient-to-r from-blue-50 to-cyan-50 px-3 rounded-lg hover:scale-110 transition duration-300 active:bg-black"
                        // while clicking update button showing current todo list
                        onClick={() => {
                            if (activeTodo) {
                                setAction("showUpdate");
                            } else {
                                setError("selectTodoError");
                                setTimeout(() => {
                                    setError({});
                                }, 2000);
                            }
                        }}
                    >
                        Update
                    </button>

                    {/* update todo list selector */}
                    {action === "showUpdate" && (
                        <ShowUpdate
                            todos={todos}
                            activeTodo={activeTodo}
                            setFormData={setFormData}
                            setAction={setAction}
                        />
                    )}
                </div>

                {/* delete box */}
                <div className="relative flex">
                    <button
                        onClick={() => {
                            if (activeTodo) {
                                setAction("showDelete");
                            } else {
                                setError("selectTodoError");
                                setTimeout(() => {
                                    setError({});
                                }, 2000);
                            }
                        }} //setting action
                        className="bg-white px-3 py-full rounded-lg hover:scale-110 transition duration-300 active:bg-black"
                    >
                        Delete
                    </button>

                    {/* showing the delete list */}
                    {action === "showDelete" && (
                        <ShowDelete
                            todos={todos}
                            activeTodo={activeTodo}
                            setFormData={setFormData}
                            setAction={setAction}
                        />
                    )}
                </div>
            </section>

            <div className="flex justify-between px-8 flex-wrap gap-5 py-3">
                {todos.map((list) => (
                    <Template
                        todoList={list}
                        setForm={setFormData}
                        setAction={setAction}
                        activeTodo={activeTodo}
                    />
                ))}
            </div>

            {/* showing the update or delete model */}
            {action === "delete" && (
                <Delete
                    formData={formData}
                    setFormData={setFormData}
                    setActivetodo={setActiveTodo}
                    setAction={setAction}
                    setPopUp={setPopUp}
                    todos={todos}
                    setTodo={setTodo}
                    action ={action}
                />
            )}

            {/* this is popup */}
            {popUp.status && (
                <PopUpModel message={popUp.message} setPop={setPopUp} />
            )}

            {(action === "add" || action === "update") && (
                <Form                                           ///Add and update form
                    formData={formData}
                    setError={setError}
                    action={action}
                    todos={todos}
                    setTodo={setTodo}
                    activeTodo={activeTodo}
                    setPopUp={setPopUp}
                    setAction={setAction}
                    setFormData={setFormData}
                    setActiveTodo={setActiveTodo}
                    error={error}
                />
            )}

            {action === "view" && (
                <View                                   ///View the todo item
                    formData={formData}
                    setAction={setAction}
                    setFormData={setFormData}  
                    action={action} 
                />
            )}
        </div>
    );
}

export default MultiTodo;
