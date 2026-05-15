export default function Projects() {
  const projects = [
    { name: "Website Redesign", status: "In Progress" },
    { name: "CRM Dashboard", status: "Completed" },
    { name: "Mobile App", status: "Planning" },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-bold">Projects</h1>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-zinc-900 border border-white/10 rounded-2xl p-6"
          >
            <h2 className="text-xl font-semibold">{project.name}</h2>
            <p className="text-white/50 mt-2">{project.status}</p>

            <button className="mt-4 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700">
              Open Project
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}