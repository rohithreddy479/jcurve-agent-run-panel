import { useEffect, useState } from "react";
import { startMockStream } from "./mock/eventEmitter";
import RunHeader from "./components/RunHeader";
import TaskList from "./components/TaskList";
import FinalOutput from "./components/FinalOutput";
import AgentThoughts from "./components/AgentThoughts";

function App() {
  const [run, setRun] = useState(null);
  const [tasks, setTasks] = useState({});
  const [finalOutput, setFinalOutput] = useState("");
  const [thoughts, setThoughts] = useState([]);

  useEffect(() => {
    startMockStream((event) => {
      
      if (event.type === "run_started") {
        setRun({ query: event.query, status: "running" });
      }

     if (event.type === "agent_thought") {
  setThoughts((prev) => {
    if (prev.includes(event.thought)) return prev;
    return [...prev, event.thought];
  });
}

      if (event.type === "task_spawned") {
        setTasks((prev) => ({
          ...prev,
          [event.task_id]: {
            ...event,
            status: "pending",
            outputs: [],
            parallel_group: event.parallel_group || null
          }
        }));
      }

      if (event.type === "task_update") {
        setTasks((prev) => ({
          ...prev,
          [event.task_id]: {
            ...(prev[event.task_id] || {}),
            status: event.status
          }
        }));
      }

      if (event.type === "partial_output") {
        setTasks((prev) => ({
          ...prev,
          [event.task_id]: {
            ...(prev[event.task_id] || {}),
            outputs: [
              ...((prev[event.task_id]?.outputs) || []),
              event.content
            ]
          }
        }));
      }

      if (event.type === "run_complete") {
        setRun((prev) => ({ ...prev, status: "complete" }));
        setFinalOutput(event.output);
      }

    });
  }, []);

  return (
    <div className="bg-gray-900 text-white min-h-screen p-6 max-w-5xl mx-auto">
      <RunHeader run={run} />
      <AgentThoughts thoughts={thoughts} />
      <TaskList tasks={tasks} />
      <FinalOutput output={finalOutput} />
    </div>
  );
}

export default App;