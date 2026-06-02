import { useState } from "react";
import { FaPlus } from "react-icons/fa";

function TodoForm({ addTodo }) {
  const [value, setValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!value.trim()) return;
    addTodo(value);
    setValue("");
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <div className="input-group">
        <input
          type="text"
          placeholder="Add a new task..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="todo-input"
        />
        <button type="submit" className="add-button" aria-label="Add task button">
          <FaPlus size={13} />
          <span>Add Task</span>
        </button>
      </div>
    </form>
  );
}

export default TodoForm;