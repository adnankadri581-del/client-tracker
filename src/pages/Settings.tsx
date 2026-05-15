export default function Settings() {
  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-bold">Settings</h1>

      <div className="bg-zinc-900 border border-white/10 rounded-2xl p-6 space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full bg-black border border-white/10 rounded-xl px-4 py-3"
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full bg-black border border-white/10 rounded-xl px-4 py-3"
        />

        <button className="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-700">
          Save Settings
        </button>
      </div>
    </div>
  );
}