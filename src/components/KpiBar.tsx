import { TrendingUp, Users, Target } from "lucide-react";
import type { TeamMember } from "../types/team";
import { motion } from "framer-motion";

export default function KpiBar({ teams }: { teams: TeamMember[] }) {
  const totalRevenue = teams.reduce((s, t) => s + t.revenue, 0);
  const totalLeads = teams.reduce((s, t) => s + t.month, 0);
  const avgAchievement = Math.round(
    (teams.reduce((s, t) => s + (t.revenue / t.target), 0) / teams.length) * 100
  );

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-white/6 border border-white/6">
          <div className="flex items-center gap-3">
            <TrendingUp /> <div className="font-semibold">Total Revenue</div>
          </div>
          <div className="text-2xl font-bold mt-2">₹{totalRevenue.toLocaleString("en-IN")}</div>
        </div>

        <div className="p-4 rounded-2xl bg-white/6 border border-white/6">
          <div className="flex items-center gap-3">
            <Users /> <div className="font-semibold">Monthly Leads</div>
          </div>
          <div className="text-2xl font-bold mt-2">{totalLeads}</div>
        </div>

        <div className="p-4 rounded-2xl bg-white/6 border border-white/6">
          <div className="flex items-center gap-3">
            <Target /> <div className="font-semibold">Avg Achievement</div>
          </div>
          <div className="text-2xl font-bold mt-2">{avgAchievement}%</div>
        </div>
      </div>
    </motion.div>
  );
}
