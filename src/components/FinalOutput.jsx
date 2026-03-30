export default function FinalOutput({ output }) {
  if (!output) return null;

  return (
    <div className="mt-10 p-6 bg-gradient-to-r from-green-600 to-green-400 rounded-xl shadow-xl border border-green-300">
      <h2 className="text-2xl font-bold mb-3">✨ Final Insight</h2>
      <p className="text-lg font-medium">{output}</p>
    </div>
  );
}