import React, { useEffect, useState, useCallback } from "react";
import Header from "../components/Header";
import TeamCard from "../components/TeamCard";
import FooterMarquee from "../components/FooterMarquee";
import RefreshPulse from "../components/RefreshPulse";
import SkeletonCard from "../components/SkeletonCard";
import KpiBar from "../components/KpiBar";
import { getTeam, updateMember } from "../services/teamService";
import { useWebsocket } from "../hooks/useWebsocket";
import { useToast } from "../hooks/useToast";
import Toast from "../components/Toast";
import ExportButtons from "../components/ExportButtons";
import type { TeamMember } from "../types/team";

export default function Dashboard() {
  const [allMembers, setAllMembers] = useState<TeamMember[]>([]);
  const [page, setPage] = useState(0);
  const [refreshTick, setRefreshTick] = useState(0);
  const [loading, setLoading] = useState(false);
  const pageSize = 4;
  const totalPages = Math.ceil(Math.max(1, allMembers.length) / pageSize);

  const { message, show } = useToast();

  const load = useCallback(async () => {
    const data = await getTeam();
    setAllMembers(data);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // WebSocket updates: receive small random boosts and patch the API (simulated)
  useWebsocket(async (msg) => {
    try {
      // find member locally
      const id = msg.id;
      const member = allMembers.find((m) => (m as any).id === id);
      if (!member) return;

      const newRevenue = member.revenue + (msg.revenueBoost || 0);
      const today = member.today + (msg.todayBoost || 0);

      // optimistic UI update
      setAllMembers((prev) =>
        prev.map((p) => (p.id === id ? { ...p, revenue: newRevenue, today } : p))
      );

      // persist in json-server
      await updateMember(id, { revenue: newRevenue, today });

      show(`Live update: ${member.name} +₹${msg.revenueBoost || 0}`);
    } catch (err) {
      // ignore
    }
  });

  // pagination + auto-advance every 10s with 1s transition
  useEffect(() => {
    const intervalMs = 10000; // 10 seconds visible
    const transitionMs = 1000;

    const id = setInterval(() => {
      setLoading(true);
      setTimeout(() => {
        setRefreshTick((t) => t + 1);
        setPage((p) => (p + 1 >= totalPages ? 0 : p + 1));
        setLoading(false);
      }, transitionMs);
    }, intervalMs);

    return () => clearInterval(id);
  }, [totalPages]);

  const start = page * pageSize;
  const visibleMembers = allMembers.slice(start, start + pageSize);
  const top = allMembers.reduce((max, t) => (t.revenue > max.revenue ? t : max), (allMembers[0] as TeamMember) || { id: 0, name: "-", revenue: 0, target: 0, today: 0, month: 0 });

  return (
    <div>
      <Header />

      <div className="text-center mt-8 mb-4">
        <h1 className="text-4xl font-bold tracking-wide">TEAM PERFORMANCE DASHBOARD</h1>
        <h5 className="text-slate-300 text-md mt-1">Live sales tracking & achievements</h5>
      </div>

      <KpiBar teams={allMembers} />

      <div className="p-6">
        <ExportButtons team={allMembers} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
        {loading
          ? visibleMembers.map((_, i) => <SkeletonCard key={i} />)
          : visibleMembers.map((member, i) => (
              <TeamCard key={`${member.name}-${refreshTick}`} member={member} index={i} refreshKey={refreshTick} />
            ))}
      </div>

      <RefreshPulse tick={refreshTick} />
      <FooterMarquee top={top} />
      <Toast message={message} />
    </div>
  );
}
