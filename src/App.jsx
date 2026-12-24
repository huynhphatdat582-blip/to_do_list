import { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoItem from "./components/TodoItem";

export default function App() {
  const [todos, setTodos] = useState([]);
  // Thêm công việc
  const addTodo = (name) => {
    const newTodo = { id: crypto.randomUUID(), name, completed: false };
    setTodos((prevTodos) => [...prevTodos, newTodo]);
  };
  // Xóa công việc
  const deleteTodo = (id) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };
  // Đổi trạng thái hoàn thành
  const toggleTodo = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };
  const remaining = todos.filter((todo) => !todo.completed).length;
  return (
    <div className="min-h-screen bg-gray-100 p-5 pt-16">
      <div className="max-w-lg mx-auto bg-white rounded-xl shadow-lg p-6">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          My Todo List
        </h1>
        <TodoForm onAdd={addTodo} />
        {todos.length === 0 ? (
          <p className="text-gray-500 text-center py-4">
            Chưa có công việc nào!
          </p>
        ) : (
          <ul className="space-y-3">
            {todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onDelete={deleteTodo}
                onToggle={toggleTodo}
              />
            ))}
          </ul>
        )}
        <div className="mt-6 pt-4 border-t border-gray-200">
          <p className="text-gray-600">Còn lại: {remaining} công việc</p>
        </div>
      </div>
    </div>
  );
}
