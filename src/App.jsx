import { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm";
import TodoItem from "./components/TodoItem";

function App() {
  // 1. Lấy dữ liệu từ LocalStorage
  const [todos, setTodos] = useState(() => {
    try {
      const savedTodos = localStorage.getItem("todos");
      return savedTodos ? JSON.parse(savedTodos) : [];
    } catch {
      return [];
    }
  });

  // 2. Tự động lưu khi todos thay đổi
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // 3. Thêm công việc
  const addTodo = (name) => {
    const newTodo = {
      id: crypto.randomUUID(),
      name: name,
      completed: false,
    };

    setTodos((prevTodos) => [...prevTodos, newTodo]);
  };

  // 4. Xóa công việc
  const deleteTodo = (id) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  // 5. Đánh dấu hoàn thành
  const toggleTodo = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  // 6. Đếm công việc chưa hoàn thành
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

export default App;
