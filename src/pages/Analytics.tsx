import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  BarChart,
  Bar,
} from "recharts";

const revenueData = [
  { month: "Jan", revenue: 4000, users: 240 },
  { month: "Feb", revenue: 3000, users: 139 },
  { month: "Mar", revenue: 5000, users: 980 },
  { month: "Apr", revenue: 4780, users: 390 },
  { month: "May", revenue: 5890, users: 480 },
  { month: "Jun", revenue: 6390, users: 380 },
];

export default function Analytics() {
  return (
    <div className="space-y-8">
      {/* Heading */}
      <div>
        <h1 className="text-5xl font-bold text-white mb-2">
          Analytics
        </h1>

        <p className="text-white/50">
          Track your business performance and growth.
        </p>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <div className="bg-zinc-900 rounded-3xl p-6 border border-white/5">
          <p className="text-white/50 text-sm mb-2">Revenue</p>
          <h2 className="text-4xl font-bold">$324K</h2>
          <span className="text-green-400 text-sm">
            +12.5%
          </span>
        </div>

        <div className="bg-zinc-900 rounded-3xl p-6 border border-white/5">
          <p className="text-white/50 text-sm mb-2">Users</p>
          <h2 className="text-4xl font-bold">12.4K</h2>
          <span className="text-green-400 text-sm">
            +8.2%
          </span>
        </div>

        <div className="bg-zinc-900 rounded-3xl p-6 border border-white/5">
          <p className="text-white/50 text-sm mb-2">Growth</p>
          <h2 className="text-4xl font-bold">68%</h2>
          <span className="text-green-400 text-sm">
            +4.1%
          </span>
        </div>

        <div className="bg-zinc-900 rounded-3xl p-6 border border-white/5">
          <p className="text-white/50 text-sm mb-2">Conversion</p>
          <h2 className="text-4xl font-bold">24%</h2>
          <span className="text-red-400 text-sm">
            -1.3%
          </span>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* Revenue Chart */}
        <div className="bg-zinc-900 rounded-3xl p-6 border border-white/5">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">
              Revenue Overview
            </h2>

            <span className="text-white/40 text-sm">
              Last 6 months
            </span>
          </div>

          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#27272a"
                />

                <XAxis
                  dataKey="month"
                  stroke="#71717a"
                />

                <YAxis stroke="#71717a" />

                <Tooltip />

                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#8b5cf6"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Users Chart */}
        <div className="bg-zinc-900 rounded-3xl p-6 border border-white/5">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">
              User Growth
            </h2>

            <span className="text-white/40 text-sm">
              Monthly Users
            </span>
          </div>

          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#27272a"
                />

                <XAxis
                  dataKey="month"
                  stroke="#71717a"
                />

                <YAxis stroke="#71717a" />

                <Tooltip />

                <Bar
                  dataKey="users"
                  fill="#06b6d4"
                  radius={[10, 10, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}