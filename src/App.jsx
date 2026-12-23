import { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoItem from "./components/TodoItem";
import UserGuide from "./components/UserGuide";

export default function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Review React useState and components", completed: false },
    { id: 2, text: "Style layout with Tailwind CSS", completed: true },
  ]);

  const handleAddTask = (text) => {
    const newTask = {
      id: Date.now(),
      text,
      completed: false,
    };
    setTasks([newTask, ...tasks]);
  };

  const handleToggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const handleClearAll = () => {
    setTasks([]);
  };

  const doneCount = tasks.filter((task) => task.completed).length;
  const notDoneCount = tasks.length - doneCount;

  return (
    <div className="min-h-screen bg-slate-100 py-8 px-4">
      <main className="max-w-2xl mx-auto bg-white rounded-2xl shadow-md border border-slate-200 p-6 sm:p-8">
        <header className="mb-6 text-center">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            My To-Do List
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Aldrich Dave T. Bitayo • BSIT 3-2 • 202415525
          </p>
        </header>

        <TodoForm onAddTask={handleAddTask} />

        <div className="flex flex-wrap items-center justify-between gap-2 mb-4 text-sm">
          <div className="flex items-center gap-3 text-slate-600">
            <span>
              Total: <strong className="text-slate-900">{tasks.length}</strong>
            </span>
            <span>
              Done: <strong className="text-emerald-600">{doneCount}</strong>
            </span>
            <span>
              Not Done:{" "}
              <strong className="text-amber-600">{notDoneCount}</strong>
            </span>
          </div>

          {tasks.length > 0 && (
            <button
              onClick={handleClearAll}
              className="text-xs sm:text-sm font-medium text-rose-600 hover:underline cursor-pointer"
            >
              Clear All
            </button>
          )}
        </div>

        {tasks.length === 0 ? (
          <div className="text-center py-8 px-4 rounded-xl border border-dashed border-slate-300 text-slate-500 text-sm">
            No tasks yet. Add your first task above!
          </div>
        ) : (
          <ul className="space-y-3">
            {tasks.map((task) => (
              <TodoItem
                key={task.id}
                task={task}
                onToggleTask={handleToggleTask}
                onDeleteTask={handleDeleteTask}
              />
            ))}
          </ul>
        )}

        <UserGuide />
      </main>
    </div>
  );
}
