import { motion } from "framer-motion";
import type { TeamMember } from "../types/team";
import { Users, Gauge, Target } from "lucide-react";

interface Props {
  member: TeamMember;
  index: number;
  refreshKey: number;
}

const formatINR = (num: number) => `₹${num.toLocaleString("en-IN")}`;

export default function TeamCard({ member, index, refreshKey }: Props) {
  const pct = Math.round((member.revenue / member.target) * 100);
   const achievementState =
    pct === 0 ? "red" : pct >= 75 ? "green" : pct >= 25 ? "yellow" : "red";

  const isHighPerformer = pct >= 75; // highlight rule

  return (
    <motion.div
      key={refreshKey}
      layout
      initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 1, ease: "easeInOut" }}
      whileHover={{
        scale: 1.05,
        boxShadow: "0px 0px 30px rgba(255,255,255,0.15)",
      }}
      className={`relative rounded-2xl p-6 backdrop-blur-xl bg-white/10 
        border shadow-xl transition-all duration-500 
        ${
          isHighPerformer
            ? "border-green-400/60 shadow-green-500/30"
            : "border-white/10"
        }
      `}
    >
      {/* Top: Avatar + Name */}
      <div className="flex flex-col items-center">
        <img
          src={`https://placehold.co/100x100/1e293b/fff?text=${member.name
            .slice(0, 2)
            .toUpperCase()}`}
          className="rounded-full mb-3 shadow-xl"
        />
        <h2 className="text-xl font-extrabold tracking-wide">{member.name}</h2>
       <p
  className={`mt-2 px-4 py-1 rounded-full text-xs font-semibold 
    ${achievementState === "green" ? "bg-green-600" : ""}
    ${achievementState === "yellow" ? "bg-yellow-500 text-black" : ""}
    ${achievementState === "red" ? "bg-red-600" : ""}
  `}
>
  {pct}% • Achievement
</p>

      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 mt-6">

        <div className="bg-white/5 p-3 rounded-xl text-center">
          <p className="text-orange-300 font-bold text-lg flex justify-center gap-1">
            <Users size={18} /> {member.today}
          </p>
          <p className="text-xs text-slate-300">Today Leads</p>
        </div>

        <div className="bg-white/5 p-3 rounded-xl text-center">
          <p className="text-blue-300 font-bold text-lg flex justify-center gap-1">
            <Gauge size={18} /> {member.month}
          </p>
          <p className="text-xs text-slate-300">Month Leads</p>
        </div>
      </div>

      {/* Revenue Progress */}
      <div className="mt-6">
        <div className="flex justify-between text-sm mb-1 text-slate-300">
          <span>{formatINR(member.revenue)}</span>
          <span>{formatINR(member.target)}</span>
        </div>

        <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 1.4, ease: "easeInOut" }}
            className={`h-full rounded-full bg-gradient-to-r ${
              isHighPerformer
                ? "from-green-400 to-green-600"
                : "from-blue-400 to-blue-600"
            }`}
          />
        </div>
      </div>

      {/* High Performer Badge */}
      {isHighPerformer && (
        <div className="absolute top-3 right-3 text-xs px-3 py-1 rounded-full bg-green-500 text-white shadow-lg">
          ⭐ Top Performer
        </div>
      )}
    </motion.div>
  );
}
