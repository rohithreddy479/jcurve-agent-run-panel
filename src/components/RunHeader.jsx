import { useEffect, useState } from "react";

export default function RunHeader({ run }) {
  const [time, setTime] = useState(0);

  useEffect(() => {
    if (!run || run.status !== "running") return;

    const interval = setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [run]);

  if (!run) return null;

  return (
    <div className="mb-6 p-5 bg-gray-800 rounded-xl border border-gray-700 shadow">
      <h2 className="text-xl font-bold">Query</h2>
      <p className="text-gray-300">{run.query}</p>

      <div className="flex justify-between mt-2 text-sm text-gray-400">
        <span>Status: {run.status}</span>
        {run.status === "running" && <span>⏱ {time}s</span>}
      </div>
    </div>
  );
}