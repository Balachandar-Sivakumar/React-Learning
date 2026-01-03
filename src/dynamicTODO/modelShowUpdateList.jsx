import React from "react";

///Model show update list
function ShowUpdate({ todos, activeTodo, setFormData, setAction }) {
    return (
        <ul className=" absolute top-12 right-0 w-64 h-64 bg-white flex flex-col gap-2 px-3 py-2 rounded-md z-50 overflow-y-scroll scrollbar-hide shadow-lg">
             <span 
            onClick={() => setAction(null)}
            className="relative top-0 left-52 text-sm cursor-pointer">❌</span>
          {(()=>{
            const active = todos.find((todo) => todo.id === activeTodo);
             if (!active || !active.lists || active.lists.length === 0) {
                    return (
                        <p className="text-gray-500 text-sm">No items found</p>
                    );
                }

                return active.lists.map((lis, ind) => (
                    <li
                        key={ind + 10}
                        className="bg-gray-300 px-3 py-1 rounded-lg cursor-pointer hover:scale-110 w-full transition duration-200"
                        onClick={() => {
                            setFormData(lis);
                            setAction("update");
                        }}
                    >
                        {lis.title}
                    </li>
                ));
          })()}
        </ul>
    );
}

export default ShowUpdate;