const statusColors = {
  running: "bg-yellow-500",
  complete: "bg-green-500",
  failed: "bg-red-500",
  cancelled: "bg-gray-500",
  pending: "bg-gray-700"
};

const statusIcons = {
  running: "🟡",
  complete: "🟢",
  failed: "🔴",
  cancelled: "⚪",
  pending: "⚫"
};

const statusText = {
  running: "Running",
  complete: "Completed",
  failed: "Failed",
  cancelled: "Stopped (Enough Data)",
  pending: "Waiting"
};

export default function TaskCard({ task }) {
  if (!task) return null;

  return (
    <div className="p-4 bg-gray-800 rounded-xl border border-gray-700 transition-all duration-300 hover:scale-[1.02] hover:border-gray-500">
      
      <div className="flex justify-between items-center">
        <h3 className="font-semibold text-sm">
          {task.label || "Unnamed Task"}
        </h3>

        <span
          className={`text-xs px-2 py-1 rounded ${
            statusColors[task.status] || "bg-gray-600"
          }`}
        >
          {statusIcons[task.status]} {statusText[task.status]}
        </span>
      </div>

      <p className="text-xs text-gray-400 mt-1">
        Agent: {task.agent || "N/A"}
      </p>

      <div className="mt-2">
        {(task.outputs || []).map((out, i) => (
          <p key={i} className="text-xs text-gray-300">
            • {out}
          </p>
        ))}
      </div>
    </div>
  );
}