import React, { useEffect, useRef } from "react";
import { todoAdd, updateTodoList } from "./mainJs";
import base64Img from "./base64Image";

const Form = ({formData, setError, action, todos, setTodo, activeTodo, setPopUp, setAction, setFormData, setActiveTodo, error}) => {

    const formRef = useRef(null)

    useEffect(() => {
        const handleHide = (e) => {
            if (
                (action === "add" || action === "update") &&
                formRef.current &&
                !formRef.current.contains(e.target)
            ) {
                resetData();
            }
        };

        document.addEventListener("mousedown", handleHide);

        return () => {
            document.removeEventListener("mousedown", handleHide);
        };
    },[]);
   
    const resetData = () => {
        setAction(null);
        setFormData({
            image: null,
            title: "",
            description: "",
            priority: "",
            status: "",
            important: false,
        });
    };    
   

    return (
        <div className="absolute py-8 text-white w-full top-0 flex items-center justify-center min-h-screen min-w-screen backdrop-blur-md">
            <form ref={formRef}
                onSubmit={(e) => {
                    e.preventDefault();

                    const newErrors = {};

                    if (!formData.title.trim()) newErrors.title = true;
                    if (!formData.description.trim())newErrors.description = true;
                    if (!formData.priority) newErrors.priority = true;
                    if (!formData.status) newErrors.status = true;

                    if (Object.keys(newErrors).length > 0) {
                        setError(newErrors);
                        setTimeout(() => {
                            setError({});
                        }, 1000);
                        return;
                    }

                    if (action === "add") {
                        todoAdd(formData, todos, setTodo, activeTodo);
                        setPopUp({ status: true, message: "Added" });
                    } else {
                        updateTodoList(todos, setTodo, formData, activeTodo);
                        setPopUp({ status: true, message: "Updated" });
                    }
                    resetData()
                    setActiveTodo(null);
                }}
                className="relative max-h-120 flex flex-col gap-4 w-96 bg-gradient-to-r from-purple-500 to-pink-500 px-12 py-4 rounded-lg shadow-lg shadow-black"
            >
                <h1 className="text-xl font-bold text-white">
                    {action === "update" ? "Update todo" : "Add Todo"}
                </h1>

                {/* File input */}
                {action === 'update' && <img src={formData.image} className=""/>}
                <input
                    type="file"
                    accept="image/*"
                    onChange={async (e) => {
                        let file = e.target.files[0];
                        if (file){
                            let base64Convered = await base64Img(file)
                            setFormData({...formData,image: base64Convered});
                        }
                    }}
                />

                {/* Title */}
                <div className="flex flex-col">
                    <label className="text-white">Enter Todo *</label>
                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={(e) =>
                            setFormData({ ...formData, title: e.target.value })
                        }
                        className={`p-2 rounded text-black ${
                            error.title ? "blink-red" : ""
                        }`}
                        placeholder="Enter todo"
                    />
                </div>

                {/* Description */}
                <div className="flex flex-col max-h-28">
                    <label className="text-white">Description *</label>
                    <textarea
                        name="description"
                        rows="3"
                        value={formData.description}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                description: e.target.value,
                            })
                        }
                        className={`p-2 rounded text-black ${
                            error.description ? "blink-red" : ""
                        }`}
                        placeholder="Enter description"
                    />
                </div>

                {/* Priority */}
                <div className="flex flex-col">
                    <label className="text-white">Priority *</label>
                    <select
                        name="priority"
                        value={formData.priority}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                priority: e.target.value,
                            })
                        }
                        className={`p-2 rounded text-black ${
                            error.priority ? "blink-red" : ""
                        }`}
                    >
                        <option value="">Select priority</option>
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                    </select>
                </div>

                <span
                    onClick={resetData}
                    className="absolute top-5 right-5 cursor-pointer"
                >
                    ❌
                </span>

                {/* Status */}
                <div className="flex flex-col text-white">
                    <span>Status *</span>
                    <label>
                        <input
                            type="radio"
                            name="status"
                            value="pending"
                            checked={formData.status === "pending"}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    status: e.target.value,
                                })
                            }
                            
                        />{" "}
                        Pending
                    </label>
                    <label>
                        <input
                            type="radio"
                            name="status"
                            value="completed"
                            checked={formData.status === "completed"}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    status: e.target.value,
                                })
                            }
                            
                        />{" "}
                        Completed
                    </label>
                    <p className={`p-1 bg-white text-red-700 rounded-lg text-center ${error.status ? 'blink-red' : 'hidden'}`}>Please select status</p>
                </div>

                {/* Important */}
                <label className="flex items-center gap-2 text-white">
                    <input
                        type="checkbox"
                        name="important"
                        checked={formData.important}
                        onChange={() =>
                            setFormData({
                                ...formData,
                                important: formData.important ? false : true,
                            })
                        }
                    />
                    Mark as important
                </label>

                {/* Submit */}
                <button
                    type="submit"
                    className="bg-black text-white py-2 rounded hover:bg-gray-800"
                >
                    {action === "update" ? "Update" : "Add"}
                </button>
            </form>
        </div>
    );
};

export default Form;
