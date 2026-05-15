export default function Clients() {
  const clients = [
    "Google",
    "Microsoft",
    "Netflix",
    "Spotify",
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-bold">Clients</h1>

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
        {clients.map((client, index) => (
          <div
            key={index}
            className="bg-zinc-900 border border-white/10 rounded-2xl p-6"
          >
            <h2 className="text-2xl font-semibold">{client}</h2>

            <p className="text-white/50 mt-2">
              Active Client
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}