import React from "react";
import "./App.css";
import AddTodo from "./components/AddTodo";
import Todos from "./components/Todos";

function App() {
  return (
    <div className="app">
      <div className="background-dots"></div>

      <main className="todo-wrapper">

        <div className="heading">
          <div className="logo-circle">✓</div>

          <h1>Todo App</h1>

          <p>
            Organize your work.Aitzaz <span>Stay productive.</span>
          </p>
        </div>

        <AddTodo />

        <Todos />

      </main>
    </div>
  );
}

export default App;