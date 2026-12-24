export default function TodoItem({ todo, onDelete, onToggle }) {
  return (
    <li className="flex items-center justify-between gap-3 bg-gray-50 border border-gray-200 rounded-lg p-3">
      <label className="flex items-center gap-3 min-w-0 cursor-pointer">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="w-5 h-5 shrink-0 cursor-pointer"
        />
        <span
          className={`break-all ${todo.completed ? "line-through text-gray-400" : "text-gray-800"}`}
        >
          {todo.name}
        </span>
      </label>
      <button
        onClick={() => onDelete(todo.id)}
        className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600 shrink-0"
      >
        Xóa
      </button>
    </li>
  );
}
