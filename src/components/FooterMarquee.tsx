import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import type { TeamMember } from "../types/team";

export default function FooterMarquee({ top }: { top: TeamMember }) {
  return (
    <div className="fixed bottom-0 w-full overflow-hidden bg-slate-800 py-4 border-t border-slate-700 z-40">
      <motion.div
        animate={{ x: ["100%", "-100%"] }}
        transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
        className="flex items-center gap-8 whitespace-nowrap text-2xl px-8"
      >
        <Trophy className="text-yellow-400" size={36} />
        <span className="font-semibold">✨ TOP TEAM PERFORMANCE</span>
        <span className="mx-2">|</span>
        <span className="font-medium">{top.name}</span>
        <span className="mx-2">|</span>
        <span>Revenue: ₹{top.revenue.toLocaleString("en-IN")}</span>
        <span className="mx-2">|</span>
        <span>Leads: {top.month}</span>
        <span className="mx-4">🚀 Keep pushing — celebrate wins!</span>
      </motion.div>
    </div>
  );
}
