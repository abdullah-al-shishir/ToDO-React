import React from "react";
import Todo_input from "./Todo_input";

const Todo_main = () => {
  return (
    <div className="mt-8">
      <h1 className="text-white font-bold text-2xl text-center mb-3">
        Your ToDo
      </h1>
      <Todo_input />
    </div>
  );
};

export default Todo_main;
