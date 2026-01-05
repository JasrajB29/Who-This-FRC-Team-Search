import axios from "axios";

const API_BASE = "http://localhost:8000";

export async function getTeamInfo(teamNumber: number) {
  const res = await axios.get(`${API_BASE}/team/${teamNumber}`);
  return res.data;
}
export async function getTeamAwards(teamNumber: number) {
  const res = await axios.get(`${API_BASE}/team/${teamNumber}/awards`);
  return res.data;
}
export async function getTeamRecentAwards(teamNumber: number, year: number) {
  const res = await axios.get(
    `${API_BASE}/team/${teamNumber}/awards?year=${year}`
  );
}
