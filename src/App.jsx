import { useState } from "react";
import "./App.css";
import Todo_main from "./Components/Todo_main";
import { UseContext } from "./useContext/UseContext";

function App() {
  const [todo, setToDO] = useState([]);
  return (
    <>
      <UseContext.Provider value={{ todo, setToDO }}>
        <Todo_main />
      </UseContext.Provider>
    </>
  );
}

export default App;
