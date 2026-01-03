import React from "react";

export const setTodoList = () => {
    
    let setter = 2;

    let count = Number(localStorage.getItem("todoCount") || setter);

    let todoList = JSON.parse(localStorage.getItem("todoList") || "[]");

    localStorage.setItem("todoCount", count);

    if (count > todoList.length) {

        return [...Array(count).keys()].map((td, i) =>
            todoList[i] ? todoList[i] : { id: i + 1, lists: [] }
        );
    } else if (count < todoList.length) {
        return todoList.slice(0, count);
    } else {
       
        return todoList;
    }
};
