import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../features/todo/todoSlice";

function AddTodo() {
  const [input, setInput] = useState("");
  const dispatch = useDispatch();

  const addTodoHandler = (e) => {
    e.preventDefault();

    if (input.trim() === "") {
      return;
    }

    dispatch(addTodo(input));
    setInput("");
  };

  return (
    <div className="todo-form-container">
      <form onSubmit={addTodoHandler} className="todo-form">
        <input
          type="text"
          placeholder="Enter your work..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="todo-input"
        />

        <button type="submit" className="add-btn">
          <span>+</span>
          Add
        </button>
      </form>
    </div>
  );
}

export default AddTodo;