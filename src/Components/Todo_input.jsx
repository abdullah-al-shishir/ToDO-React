import React, { useContext, useEffect, useState } from "react";
import { UseContext } from "../useContext/UseContext";
import Todo_list from "./Todo_list";

function Todo_input() {
  const { todo, setToDO } = useContext(UseContext);
  const [input, setInput] = useState("");

  const handleInput = (e) => {
    setInput(e.target.value);
  };

  const handleToDO = (e) => {
    e.preventDefault();

    if (!input.trim()) return; // Optional: Prevent adding empty todos

    setToDO((prevTodo) => [...prevTodo, input.trim()]);
    setInput("");
  };
  useEffect(() => {
    console.log("Added ToDo:", input.trim());
  }, [todo]);

  return (
    <form onSubmit={handleToDO}>
      <input
        type="text"
        name=""
        id=""
        className="bg-amber-200 w-[250px] p-1 rounded-md"
        onChange={handleInput}
        value={input}
      />
      <button className="text-white p-1 bg-blue-600 ml-2 rounded-lg hover:cursor-pointer active:bg-blue-800">
        Add ToDo
      </button>
      <Todo_list />
    </form>
  );
}

export default Todo_input;
