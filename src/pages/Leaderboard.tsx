import React, { useEffect, useState } from "react";
import { getTeam } from "../services/teamService";

export default function Leaderboard() {
  const [team, setTeam] = useState<any[]>([]);

  useEffect(() => {
    getTeam().then((data) => setTeam([...data].sort((a, b) => b.revenue - a.revenue)));
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">Leaderboard</h1>
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-white/10">
            <th className="py-2">Rank</th>
            <th>Name</th>
            <th>Revenue</th>
            <th>Leads</th>
          </tr>
        </thead>
        <tbody>
          {team.map((t, i) => (
            <tr key={t.id} className="border-b border-white/10">
              <td className="py-2">{i + 1}</td>
              <td>{t.name}</td>
              <td>₹{t.revenue.toLocaleString("en-IN")}</td>
              <td>{t.month}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
