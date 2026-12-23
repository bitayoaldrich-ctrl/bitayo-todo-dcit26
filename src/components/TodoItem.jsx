export default function TodoItem({ task, onToggleTask, onDeleteTask }) {
  return (
    <li className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center gap-3 min-w-0">
        <span
          className={`shrink-0 px-2.5 py-1 text-xs font-semibold rounded-full ${
            task.completed
              ? "bg-emerald-100 text-emerald-700"
              : "bg-amber-100 text-amber-700"
          }`}
        >
          {task.completed ? "Done" : "Not Done"}
        </span>
        <span
          className={`text-sm sm:text-base break-words ${
            task.completed ? "line-through text-slate-400" : "text-slate-800"
          }`}
        >
          {task.text}
        </span>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          onClick={() => onToggleTask(task.id)}
          className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition cursor-pointer ${
            task.completed
              ? "bg-amber-500 text-white hover:bg-amber-600"
              : "bg-emerald-600 text-white hover:bg-emerald-700"
          }`}
        >
          {task.completed ? "Mark Not Done" : "Mark Done"}
        </button>
        <button
          onClick={() => onDeleteTask(task.id)}
          className="px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg bg-rose-600 text-white hover:bg-rose-700 transition cursor-pointer"
        >
          Delete
        </button>
      </div>
    </li>
  );
}
