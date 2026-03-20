"use client";

import { useState } from "react";

type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

type Filter = "all" | "active" | "completed";

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: "Next.jsを学ぶ", completed: false },
    { id: 2, text: "TODOアプリを作る", completed: true },
  ]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  const addTodo = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setTodos([...todos, { id: Date.now(), text: trimmed, completed: false }]);
    setInput("");
  };

  const toggleTodo = (id: number) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const clearCompleted = () => {
    setTodos(todos.filter((t) => !t.completed));
  };

  const filtered = todos.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  const activeCount = todos.filter((t) => !t.completed).length;

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-100 to-blue-100 flex items-start justify-center pt-20 px-4">
      <div className="w-full max-w-md">
        <h1 className="text-4xl font-bold text-center text-purple-700 mb-8 tracking-tight">
          TODO
        </h1>

        {/* Input */}
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTodo()}
            placeholder="新しいタスクを入力..."
            className="flex-1 px-4 py-3 rounded-xl shadow bg-white outline-none text-gray-700 focus:ring-2 focus:ring-purple-400"
          />
          <button
            onClick={addTodo}
            className="px-5 py-3 bg-purple-600 text-white rounded-xl shadow hover:bg-purple-700 active:scale-95 transition font-semibold"
          >
            追加
          </button>
        </div>

        {/* Todo list */}
        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
          {filtered.length === 0 ? (
            <p className="text-center text-gray-400 py-10">タスクがありません</p>
          ) : (
            <ul>
              {filtered.map((todo, index) => (
                <li
                  key={todo.id}
                  className={`flex items-center gap-3 px-5 py-4 ${
                    index !== filtered.length - 1 ? "border-b border-gray-100" : ""
                  }`}
                >
                  <button
                    onClick={() => toggleTodo(todo.id)}
                    className={`w-6 h-6 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition ${
                      todo.completed
                        ? "bg-purple-500 border-purple-500 text-white"
                        : "border-gray-300 hover:border-purple-400"
                    }`}
                  >
                    {todo.completed && (
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </button>
                  <span
                    className={`flex-1 text-gray-700 ${
                      todo.completed ? "line-through text-gray-400" : ""
                    }`}
                  >
                    {todo.text}
                  </span>
                  <button
                    onClick={() => deleteTodo(todo.id)}
                    className="text-gray-300 hover:text-red-400 transition text-lg leading-none"
                    aria-label="削除"
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
          )}

          {/* Footer */}
          <div className="flex items-center justify-between px-5 py-3 border-t border-gray-100 text-sm text-gray-400">
            <span>{activeCount} 件残り</span>
            <div className="flex gap-2">
              {(["all", "active", "completed"] as Filter[]).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-2 py-1 rounded transition ${
                    filter === f
                      ? "text-purple-600 font-semibold"
                      : "hover:text-gray-600"
                  }`}
                >
                  {f === "all" ? "すべて" : f === "active" ? "未完了" : "完了済み"}
                </button>
              ))}
            </div>
            <button
              onClick={clearCompleted}
              className="hover:text-red-400 transition"
            >
              完了を削除
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
