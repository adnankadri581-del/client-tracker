export default function Calendar() {
  const meetings = [
    "Client Meeting - 10 AM",
    "Team Standup - 1 PM",
    "Design Review - 4 PM",
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-bold">Calendar</h1>

      <div className="bg-zinc-900 border border-white/10 rounded-2xl p-6">
        {meetings.map((meeting, index) => (
          <div
            key={index}
            className="py-4 border-b border-white/10 last:border-none"
          >
            {meeting}
          </div>
        ))}
      </div>
    </div>
  );
}