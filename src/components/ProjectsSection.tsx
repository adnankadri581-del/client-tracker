function ProjectsSection() {
  return (
    <div className="bg-zinc-900 rounded-2xl p-6 mt-6">
      <h2 className="text-2xl font-bold text-white mb-4">
        Active Projects
      </h2>

      <div className="space-y-4">
        <div className="bg-black rounded-xl p-4 border border-zinc-800">
          <h3 className="text-white font-semibold">
            Brand Redesign
          </h3>

          <p className="text-zinc-400 text-sm">
            Acme Corp
          </p>

          <div className="w-full h-2 bg-zinc-800 rounded-full mt-4">
            <div className="w-2/3 h-2 bg-fuchsia-500 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectsSection;