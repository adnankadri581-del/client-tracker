function QuickActions() {
  return (
    <div className="bg-zinc-900 rounded-2xl p-6 mt-6">
      <h2 className="text-2xl font-bold text-white mb-4">
        Quick Actions
      </h2>

      <div className="grid gap-4">
        <button className="bg-fuchsia-600 hover:bg-fuchsia-700 text-white py-3 rounded-xl transition">
          New Project
        </button>

        <button className="bg-cyan-600 hover:bg-cyan-700 text-white py-3 rounded-xl transition">
          Upload Files
        </button>

        <button className="bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl transition">
          Invite Team
        </button>
      </div>
    </div>
  );
}

export default QuickActions;