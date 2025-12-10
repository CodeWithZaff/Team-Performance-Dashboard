import { http } from "../api/http";
import type { TeamMember } from "../types/team";

export async function getTeam(): Promise<TeamMember[]> {
  const res = await http.get("/team");
  return res.data;
}

export async function updateMember(id: number, patch: Partial<TeamMember>) {
  const res = await http.patch(`/team/${id}`, patch);
  return res.data;
}
