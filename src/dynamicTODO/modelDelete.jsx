import React, { useEffect, useRef } from "react";
import { todoDelete } from "./mainJs";
import useHandleHide from "./hideModels";

function Delete({formData,setFormData,setAction,todos,setTodo, setPopUp,setActivetodo,action}) {

    const deleteRef = useRef(null)

    useEffect(() => {
        const deleteHide = (e) => {
            if (action === "delete" && deleteRef.current && !deleteRef.current.contains(e.target)) {
                resetData()
            }
        };

        document.addEventListener('mousedown',deleteHide)

        return () => {
            document.removeEventListener('mousedown',deleteHide)
        }

    },[]);

    const resetData = () => {
        setFormData({
            image: null,
            title: "",
            description: "",
            priority: "",
            status: "",
            important: false,
        });
        setAction(null);
    };

    return (
        <div className="fixed text-white w-full top-0 flex items-center justify-center min-h-screen min-w-screen backdrop-blur-md">
            <div ref={deleteRef} className="relative flex flex-col w-96 bg-gradient-to-r from-purple-500 to-pink-500 px-12 py-4 rounded-lg shadow-lg shadow-black">
                <h1 className="text-2xl text-center font-bold pb-3">
                    Delete Todo
                </h1>
                Tdod : {formData.title}
                <div className="flex gap-2 justify-between">
                    <button
                        // if cancel clear everything
                        onClick={resetData}
                        className="bg-white rounded-md m-5 px-2 text-black"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={() => {
                            // deleting todo after clear details
                            todoDelete(todos, setTodo, formData);
                            setPopUp({ status: true, message: "Deleted" });
                            setFormData({
                                image: null,
                                title: "",
                                description: "",
                                priority: "",
                                status: "",
                                important: false,
                            });
                            setAction(null);
                            setActivetodo(null);
                        }}
                        className="bg-red-500 rounded-md m-5 p-2 px-2"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Delete;
