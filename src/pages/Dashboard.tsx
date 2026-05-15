import Topbar from "../components/Topbar";
import { motion } from "framer-motion";
import {
  FolderKanban,
  CheckCircle2,
  Users,
  TrendingUp,
  Plus,
  Upload,
  Calendar,
} from "lucide-react";

import StatCard from "../components/StatsCards";

/* TEMP COMPONENTS */
const ProjectCard = ({ project }: any) => (
  <div className="p-4 rounded-lg bg-black/20 border border-white/10">
    <h4 className="font-semibold">{project.name}</h4>
    <p className="text-sm text-white/50">{project.status}</p>
  </div>
);

const ActivityTimeline = ({ activities }: any) => (
  <div className="space-y-2">
    {activities.map((item: any, i: number) => (
      <div key={i} className="text-sm text-white/70">
        {item}
      </div>
    ))}
  </div>
);

const QuickActionButton = ({
  icon: Icon,
  label,
  gradient,
}: any) => (
  <button
    className={`w-full p-3 rounded-lg bg-gradient-to-r ${gradient} text-white`}
  >
    <div className="flex items-center gap-2">
      <Icon size={16} />
      {label}
    </div>
  </button>
);

/* SAMPLE DATA */
const sampleProjects = [
  { id: 1, name: "Website Redesign", status: "In Progress" },
  { id: 2, name: "Mobile App", status: "Planning" },
  { id: 3, name: "CRM Dashboard", status: "Completed" },
];

const sampleActivities = [
  "Alex updated Website Redesign",
  "John uploaded new assets",
  "Meeting scheduled for tomorrow",
];

const sampleTeam = [
  {
    id: 1,
    avatar: "A",
    name: "Alex",
    role: "Designer",
    status: "online",
    activeProjects: 3,
  },
  {
    id: 2,
    avatar: "J",
    name: "John",
    role: "Developer",
    status: "away",
    activeProjects: 2,
  },
  {
    id: 3,
    avatar: "S",
    name: "Sarah",
    role: "Manager",
    status: "offline",
    activeProjects: 4,
  },
  {
    id: 4,
    avatar: "M",
    name: "Mike",
    role: "QA",
    status: "online",
    activeProjects: 1,
  },
];

export default function Dashboard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
        <Topbar />
      {/* Welcome Section */}
      <div>
        <h1 className="text-3xl font-bold mb-2">Welcome back, Alex 👋</h1>
        <p className="text-white/60">
          Here's what's happening with your projects today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Active Projects"
          value="12"
          change="+2 from last month"
          trend="up"
          icon={FolderKanban}
        />
        <StatCard
          label="Tasks Completed"
          value="147"
          change="+23% this week"
          trend="up"
          icon={CheckCircle2}
        />
        <StatCard
          label="Team Members"
          value="24"
          change="+3 new members"
          trend="up"
          icon={Users}
        />
        <StatCard
          label="Total Revenue"
          value="$324K"
          change="-5% from last month"
          trend="down"
          icon={TrendingUp}
        />
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Projects Overview */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-[#111111] border border-white/5 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">Active Projects</h2>
              <button className="text-sm text-white/60 hover:text-white transition-colors">
                View All
              </button>
            </div>
            <div className="space-y-4">
              {sampleProjects.slice(0, 3).map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-[#111111] border border-white/5 rounded-xl p-6">
            <h2 className="text-xl font-semibold mb-6">Recent Activity</h2>
            <ActivityTimeline activities={sampleActivities} />
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="bg-[#111111] border border-white/5 rounded-xl p-6">
            <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <QuickActionButton
                icon={Plus}
                label="New Project"
                gradient="from-violet-500 to-fuchsia-500"
              />
              <QuickActionButton
                icon={Upload}
                label="Upload Files"
                gradient="from-blue-500 to-cyan-500"
              />
              <QuickActionButton
                icon={Users}
                label="Invite Team"
                gradient="from-emerald-500 to-teal-500"
              />
              <QuickActionButton
                icon={Calendar}
                label="Schedule Meeting"
                gradient="from-orange-500 to-red-500"
              />
            </div>
          </div>

          {/* Team Status */}
          <div className="bg-[#111111] border border-white/5 rounded-xl p-6">
            <h3 className="text-lg font-semibold mb-4">Team Status</h3>
            <div className="space-y-3">
              {sampleTeam.slice(0, 4).map((member) => (
                <div
                  key={member.id}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center font-medium text-sm">
                        {member.avatar}
                      </div>
                      <span
                        className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-[#111111] ${
                          member.status === 'online'
                            ? 'bg-emerald-500'
                            : member.status === 'away'
                            ? 'bg-yellow-500'
                            : 'bg-white/20'
                        }`}
                      ></span>
                    </div>
                    <div>
                      <div className="text-sm font-medium">{member.name}</div>
                      <div className="text-xs text-white/40">{member.role}</div>
                    </div>
                  </div>
                  <div className="text-xs text-white/40">
                    {member.activeProjects} projects
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}