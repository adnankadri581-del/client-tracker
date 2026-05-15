import { motion } from "framer-motion";

interface StatCardProps {
  label: string;
  value: string;
  change: string;
  trend: string;
  icon: any;
}

export default function StatCard({
  label,
  value,
}: StatCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="bg-[#111111] border border-white/5 rounded-2xl p-5"
    >
      <div className="text-white/60 text-sm mb-2">
        {label}
      </div>

      <div className="text-4xl font-bold">
        {value}
      </div>
    </motion.div>
  );
}