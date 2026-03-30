export default function AgentThoughts({ thoughts }) {
  if (!thoughts.length) return null;

  return (
    <div className="mb-6 p-4 bg-purple-800 rounded-xl">
      <h2 className="font-bold mb-2">Agent Thinking 🧠</h2>
      {thoughts.map((t, i) => (
        <p key={i} className="text-sm">
          • {t}
        </p>
      ))}
    </div>
  );
}