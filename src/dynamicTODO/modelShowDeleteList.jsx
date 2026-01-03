import React from "react";

///Model show delete list

export function ShowDelete({
  todos,
  setAction,
  setFormData,
  activeTodo
}) {
  const active = todos.find((todo) => todo.id === activeTodo);

  return (
    <ul
      className="
        absolute top-12 right-0
        w-64 h-64
        bg-white
        flex flex-col gap-2
        px-3 py-2
        rounded-md
        z-50
        overflow-y-scroll scrollbar-hide
        shadow-lg
      "
    >
      {/* Close button */}
      <li className="flex justify-end">
        <button
          onClick={() => setAction(null)}
          className="text-sm cursor-pointer"
        >
          ❌
        </button>
      </li>

      {!active || !active.lists?.length ? (
        <li className="text-gray-500 text-sm text-center">
          No items found
        </li>
      ) : (
        active.lists.map((li) => (
          <li
            key={li.id}
            className="
              bg-gray-300
              px-3 py-1
              rounded-lg
              cursor-pointer
              hover:scale-105
              transition
            "
            onClick={() => {
              setFormData(li);
              setAction("delete");
            }}
          >
            {li.title}
          </li>
        ))
      )}
    </ul>
  );
}

export default ShowDelete;
