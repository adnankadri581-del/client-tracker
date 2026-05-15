export default function Team() {
  const members = [
    "Alex",
    "John",
    "Sarah",
    "Emma",
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-bold">Team</h1>

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
        {members.map((member, index) => (
          <div
            key={index}
            className="bg-zinc-900 border border-white/10 rounded-2xl p-6"
          >
            <div className="w-14 h-14 rounded-full bg-purple-600 flex items-center justify-center text-xl font-bold">
              {member[0]}
            </div>

            <h2 className="mt-4 text-xl font-semibold">
              {member}
            </h2>

            <p className="text-white/50">
              UI/UX Designer
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}