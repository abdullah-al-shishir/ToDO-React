import React, { useContext } from "react";
import { UseContext } from "../useContext/UseContext";

function Todo_list() {
  const { todo, setToDO } = useContext(UseContext);

  const handleDelete = (itemToDelete) => {
    const filteredToDos = todo.filter(
      (currentTodo) => currentTodo !== itemToDelete
    );

    setToDO(filteredToDos);
  };

  return (
    <ul>
      {todo.map((ToDO, index) => (
        <li
          key={index}
          className="mt-1 p-2 flex justify-between bg-gray-100 rounded-md"
        >
          <span className="mt-1"> {ToDO}</span>
          <button
            type="button"
            onClick={() => handleDelete(ToDO)} // Pass the specific ToDo item to the handler
            className="bg-red-500 p-1 rounded-md hover:cursor-pointer active:bg-red-700"
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

export default Todo_list;
