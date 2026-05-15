import { useTheme } from "next-themes";

export default function Topbar() {

  const { theme, setTheme } = useTheme();

  return (
    <div className="flex items-center justify-between mb-8">

      <div>
        <h2 className="text-2xl font-bold">
          Welcome Back 👋
        </h2>

        <p className="text-white/50">
          Manage your projects easily
        </p>
      </div>

      <div className="flex items-center gap-4">

        <button
          onClick={() =>
            setTheme(theme === "dark" ? "light" : "dark")
          }
          className="px-4 py-2 rounded-xl bg-red-500 text-white"
        >
          Toggle Theme
        </button>

        <input
          placeholder="Search..."
          className="bg-zinc-900 border border-white/10 rounded-xl px-4 py-3 outline-none"
        />

        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-blue-500" />

      </div>
    </div>
  );
}