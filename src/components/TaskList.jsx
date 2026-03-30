import TaskCard from "./TaskCard";

export default function TaskList({ tasks }) {
  if (Object.keys(tasks).length === 0) {
    return (
      <div className="text-center text-gray-500 mt-10">
        No active run...
      </div>
    );
  }

  const grouped = {};

  Object.values(tasks).forEach((task) => {
    const group = task.parallel_group || task.task_id;

    if (!grouped[group]) grouped[group] = [];
    grouped[group].push(task);
  });

  return (
    <div className="space-y-6 mt-6">
      
      <h2 className="text-lg font-semibold">Execution Flow</h2>

      {Object.values(grouped).map((group, index) => (
        <div key={index}>
          
          {group.length > 1 && (
            <p className="text-xs text-gray-400 mb-2">
              ⚡ Parallel Tasks
            </p>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {group.map((task) => (
              <TaskCard key={task.task_id} task={task} />
            ))}
          </div>

        </div>
      ))}
    </div>
  );
}