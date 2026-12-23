export default function UserGuide() {
  return (
    <section className="mt-8 p-5 rounded-xl bg-slate-50 border border-slate-200">
      <h2 className="text-lg font-semibold text-slate-800 mb-3">
        Instructions / User Guide
      </h2>
      <ul className="space-y-2 text-sm text-slate-600 list-disc list-inside">
        <li>
          <span className="font-medium text-slate-800">How to add a task:</span>{" "}
          Type your task into the input box above and click the{" "}
          <span className="font-medium text-blue-600">Add Task</span> button (or
          press Enter).
        </li>
        <li>
          <span className="font-medium text-slate-800">
            How to mark a task as Done or Not Done:
          </span>{" "}
          Click the{" "}
          <span className="font-medium text-emerald-600">Mark Done</span> button
          to complete a task, or click{" "}
          <span className="font-medium text-amber-600">Mark Not Done</span> to
          change its status back.
        </li>
        <li>
          <span className="font-medium text-slate-800">
            How to delete a task:
          </span>{" "}
          Click the <span className="font-medium text-rose-600">Delete</span>{" "}
          button next to any task to remove it from the list.
        </li>
        <li>
          <span className="font-medium text-slate-800">
            How to clear all tasks:
          </span>{" "}
          Use the <span className="font-medium text-slate-800">Clear All</span>{" "}
          button when you want to reset your list.
        </li>
      </ul>
    </section>
  );
}
