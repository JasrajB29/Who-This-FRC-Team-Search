"use client";
import { getTeamInfo, getTeamAwards, getTeamRecentAwards } from "@/lib/api";
import { useState } from "react";

export default function Home() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");
  const handleSearch = async () => {
    setError("");
    setResult(null);

    if (!query) {
      setError("Please enter a team number.");
      return;
    }

    const teamNumber = Number(query);
    if (!Number.isInteger(teamNumber) || teamNumber <= 0) {
      setError("Team number must be a positive whole number.");
      return;
    }
    try {
      const res = await getTeamInfo(teamNumber);
      console.log(res);
      setResult(res);
    } catch (err: any) {
      setError(
        err.response ? `API error (${err.response.status})` : "Network error"
      );
    }
  };
  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Team Lookup</h1>

      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Enter FRC Team Number"
        className="border p-2 rounded w-full mb-4"
      />
      <button
        onClick={handleSearch}
        className="bg-blue-600 text-white px-4 py-2 rounded w-full"
      >
        Search
      </button>

      {error && <p className="text-red-600 mt-2">{error}</p>}

      {result && (
        <div className="mt-6 rounded-xl border border-zinc-800 bg-zinc-900 p-5">
          <h2 className="text-xl font-semibold text-white mb-4">
            Results for Team {result.team_number}
          </h2>
          <div className="grid grid-cols-2 gap-4 mb-5">
            <div className="rounded-lg bg-zinc-800 p-4">
              <p className="text-sm text-zinc-400">Rookie Year</p>
              <p className="text-2xl font-bold text-white">
                {result.rookie_year}
              </p>
            </div>
            <div className="rounded-lg bg-zinc-800 p-4">
              <p className="text-sm text-zinc-400">Total Awards</p>
              <p className="text-2xl font-bold text-white">
                {result.total_awards}
              </p>
            </div>

            <div className="rounded-lg bg-zinc-800 p-4">
              <p className="text-sm text-zinc-400">Recent Awards (3 yrs)</p>
              <p className="text-2xl font-bold text-white">
                {result.recent_awards_count}
              </p>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">
              Award Breakdown
            </h3>

            <div className="space-y-2">
              {Object.entries(
                result.award_breakdown as Record<string, number>
              ).map(([category, count]) => (
                <div
                  key={category}
                  className="flex items-center justify-between rounded-md bg-zinc-800 px-4 py-2"
                >
                  <span className="text-zinc-300">{category}</span>
                  <span className="font-semibold text-white">{count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
