import { NavLink } from "react-router-dom";
import { BarChart2, Home, Trophy } from "lucide-react";
import clini_logo from "../assets/logo.webp";

export default function Sidebar() {
  return (
    <aside className="w-72 min-h-screen bg-slate-900/90 backdrop-blur-xl border-r border-white/10 p-6">
      <div className="mb-8 flex items-center gap-3">
        <img src={clini_logo} alt="logo" className="w-22 h-12 object-contain" />
        {/* <div>
          <div className="font-bold text-lg">TEAM DASH</div>
          <div className="text-xs text-slate-400">Operations Console</div>
        </div> */}
      </div>

      <nav className="flex flex-col gap-3">
        <NavLink to="/" className={({ isActive }) => `flex items-center gap-3 p-3 rounded ${isActive ? "bg-white/6" : "hover:bg-white/3"}`}>
          <Home /> <span>Dashboard</span>
        </NavLink>

        <NavLink to="/analytics" className={({ isActive }) => `flex items-center gap-3 p-3 rounded ${isActive ? "bg-white/6" : "hover:bg-white/3"}`}>
          <BarChart2 /> <span>Analytics</span>
        </NavLink>

        <NavLink to="/leaderboard" className={({ isActive }) => `flex items-center gap-3 p-3 rounded ${isActive ? "bg-white/6" : "hover:bg-white/3"}`}>
          <Trophy /> <span>Leaderboard</span>
        </NavLink>
      </nav>
    </aside>
  );
}
