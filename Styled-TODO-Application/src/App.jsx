import { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

import "./styles/App.css";
import "./styles/Form.css";
import "./styles/Todo.css";
import "./styles/Responsive.css";

function App() {
  
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("taskflow_todos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  useEffect(() => {
    localStorage.setItem("taskflow_todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = (task) => {
    setTodos([
      ...todos,
      {
        id: Date.now(),
        text: task,
        completed: false
      }
    ]);
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  return (
    <div className="page-wrapper">
      <div className="main-container">
        
        <header className="header">
          <h1>TaskFlow</h1>
          <p>Optimize your focus and daily workflows</p>
        </header>

        <TodoForm addTodo={addTodo} />

        <TodoList
          todos={todos}
          deleteTodo={deleteTodo}
          toggleTodo={toggleTodo}
        />

      </div>
    </div>
  );
}

export default App;