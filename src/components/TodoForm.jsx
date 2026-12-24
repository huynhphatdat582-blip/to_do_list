import { useState } from "react";

export default function TodoForm({ onAdd }) {
  const [input, setInput] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() === "") return;
    onAdd(input.trim());
    setInput("");
  };
  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <input
        type="text"
        aria-label="Tên công việc"
        placeholder="Nhập tên công việc..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="min-w-0 flex-1 border border-gray-300 rounded-lg px-4 py-2 outline-none focus:border-blue-500"
      />
      <button
        type="submit"
        className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
      >
        Thêm
      </button>
    </form>
  );
}
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/huynhphatdat582-blip/to_do_list.git
git push -u origin main