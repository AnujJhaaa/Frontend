import { FaTrash, FaCheckCircle, FaRegCircle } from "react-icons/fa";

function TodoItem({ todo, deleteTodo, toggleTodo }) {
  return (
    <div className={`todo-item ${todo.completed ? "completed" : ""}`}>
      <button 
        onClick={() => toggleTodo(todo.id)} 
        className="check-button"
        aria-label="Toggle completed state"
      >
        {todo.completed ? (
          <FaCheckCircle className="check-icon-active" size={19} />
        ) : (
          <FaRegCircle size={19} />
        )}
      </button>

      <span className="todo-text">{todo.text}</span>

      <button 
        onClick={() => deleteTodo(todo.id)} 
        className="delete-button"
        title="Delete Task"
        aria-label="Delete item button"
      >
        <FaTrash size={13} />
      </button>
    </div>
  );
}

export default TodoItem;