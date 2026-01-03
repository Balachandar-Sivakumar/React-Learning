import React, { useState } from "react";


// Adding todo
export function todoAdd(data,todos,setTodo,activeTodo) {
    let addTodo =  todos.map((todo) =>
            todo.id === activeTodo? {...todo,lists: [...todo.lists,{...data,id: todo.lists.length+1,parentId:todo.id},],}: todo)
    setTodo(addTodo);
}


// updating the todo
export function updateTodoList(todos,setTodo,uptTodo) {

    let updatedTodo = todos.map((todd) =>todd.id === uptTodo.parentId ? {...todd,lists: todd.lists.map((tds) =>tds.id === uptTodo.id? { ...uptTodo} : tds)}: todd)
    
    setTodo(updatedTodo);

}

// delete todo
export function todoDelete(todos,setTodo,getTodo){
    let filteredTodo = todos.map(todo => getTodo.parentId === todo.id ? {...todo,lists:todo.lists.filter(li => li.id !== getTodo.id)}: todo)
    let arrangeTodo = filteredTodo.map(todo => getTodo.parentId === todo.id ? {...todo,lists:todo.lists.map((lis,i) => {return{...lis,id:i+1}})}:todo)
    setTodo(arrangeTodo)
}

// pop model
export function PopUpModel({message,setPop}) {

    setTimeout(() => {
        setPop({status:false,message:''})
    }, 1000);                               //after one hide the model

    return (
        <div className="absolute bg-transparent top-0 text-black flex items-center justify-center absolute w-full min-h-screen backdrop-blur">
            <div className="bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-12 rounded-lg shadow-lg shadow-white">
                <h1 className="text-white font-bold text-xl">
                    Todo {message} successfully
                </h1>
            </div>
        </div>
    );
}
