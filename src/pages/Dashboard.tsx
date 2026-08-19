import { Link, Navigate, useNavigate } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import API_BASE from "@/lib/api";
import { getUser, isLoggedIn, logoutUser } from "@/lib/storage";

type MatchType = {
  _id?: string;
  id?: number;
  player1: string;
  player2: string;
  winner: string;
  draw: boolean;
  date: string;
  txHash?: string;
  walletAddress?: string;
  game?: string;
  createdAt?: string;
};

const Dashboard = () => {
  const navigate = useNavigate();
  const user = getUser();

  const [matches, setMatches] = useState<MatchType[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const username = (user?.username || user?.email || "Player").toLowerCase();

  useEffect(() => {
    if (!isLoggedIn()) {
      navigate("/login", { replace: true });
      return;
    }

    const loadMatches = async () => {
      try {
        const res = await fetch(`${API_BASE}/match/all`);
        const data = await res.json();

        console.log("Dashboard API Response:", data);

        if (!data?.success) {
          setMatches([]);
          return;
        }

        const allMatches: MatchType[] = Array.isArray(data.matches)
          ? data.matches
          : [];

        console.log("All Matches:", allMatches);
        console.log("Current User:", username);

        const filteredMatches = allMatches.filter((match) => {
          const p1 = match.player1?.toLowerCase?.() || "";
          const p2 = match.player2?.toLowerCase?.() || "";
          return p1 === username || p2 === username;
        });

        console.log("Filtered Matches:", filteredMatches);

        setMatches(filteredMatches);
      } catch (error) {
        console.error("Failed to load dashboard matches:", error);
        setMatches([]);
      } finally {
        setLoading(false);
      }
    };

    loadMatches();
  }, [navigate, username]);

  if (!isLoggedIn()) {
    return <Navigate to="/login" replace />;
  }

  const sortedMatches = useMemo(() => {
    return [...matches].sort((a, b) => {
      const aTime = new Date(a.createdAt || a.date || "").getTime();
      const bTime = new Date(b.createdAt || b.date || "").getTime();
      return bTime - aTime;
    });
  }, [matches]);

  const totalMatches = matches.length;

  let wins = 0;
  let losses = 0;
  let draws = 0;

  matches.forEach((match) => {
    const winnerName = match.winner?.toLowerCase?.() || "";

    if (match.draw) {
      draws += 1;
    } else if (winnerName === username) {
      wins += 1;
    } else {
      losses += 1;
    }
  });

  const winRate =
    totalMatches > 0 ? ((wins / totalMatches) * 100).toFixed(1) : "0.0";

  const recentMatches = sortedMatches.slice(0, 5);

  const latestWalletAddress =
    recentMatches.find((match) => match.walletAddress)?.walletAddress || "";

  const displayName = user?.username || user?.email || "Player";

  const handleLogout = () => {
    logoutUser();
    navigate("/", { replace: true });
  };

  return (
    <div className="min-h-screen bg-black text-white px-4 py-28">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-4xl font-bold text-cyan-400">
              Player Dashboard
            </h1>
            <p className="mt-2 text-zinc-400">
              Welcome back,{" "}
              <span className="font-semibold text-white">{displayName}</span>
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/tic-tac-toe"
              className="rounded-lg bg-cyan-400 px-5 py-2 font-semibold text-black transition hover:opacity-90"
            >
              Play Game
            </Link>

            <Link
              to="/leaderboard"
              className="rounded-lg border border-cyan-400 px-5 py-2 text-cyan-400 transition hover:bg-cyan-400 hover:text-black"
            >
              Leaderboard
            </Link>

            <Link
              to="/history"
              className="rounded-lg border border-cyan-400 px-5 py-2 text-cyan-400 transition hover:bg-cyan-400 hover:text-black"
            >
              Match History
            </Link>

            <button
              onClick={handleLogout}
              className="rounded-lg border border-red-500 px-5 py-2 text-red-400 transition hover:bg-red-500 hover:text-white"
            >
              Logout
            </button>
          </div>
        </div>

        <div className="mb-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          <div className="rounded-2xl border border-cyan-500/20 bg-zinc-900 p-6">
            <p className="text-sm text-zinc-400">Username</p>
            <h2 className="mt-2 text-2xl font-bold">{displayName}</h2>
          </div>

          <div className="rounded-2xl border border-cyan-500/20 bg-zinc-900 p-6">
            <p className="text-sm text-zinc-400">Total Matches</p>
            <h2 className="mt-2 text-2xl font-bold text-cyan-400">
              {totalMatches}
            </h2>
          </div>

          <div className="rounded-2xl border border-green-500/20 bg-green-950 p-6">
            <p className="text-sm text-zinc-300">Wins</p>
            <h2 className="mt-2 text-2xl font-bold text-green-400">
              {wins}
            </h2>
          </div>

          <div className="rounded-2xl border border-red-500/20 bg-red-950 p-6">
            <p className="text-sm text-zinc-300">Losses</p>
            <h2 className="mt-2 text-2xl font-bold text-red-400">
              {losses}
            </h2>
          </div>

          <div className="rounded-2xl border border-yellow-500/20 bg-yellow-950 p-6">
            <p className="text-sm text-zinc-300">Draws</p>
            <h2 className="mt-2 text-2xl font-bold text-yellow-400">
              {draws}
            </h2>
          </div>
        </div>

        <div className="mb-10 grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-cyan-500/20 bg-zinc-900 p-6 lg:col-span-1">
            <h3 className="mb-4 text-xl font-semibold text-cyan-400">
              Performance Overview
            </h3>

            <div className="space-y-3 text-zinc-300">
              <p>
                <span className="text-zinc-500">Player:</span> {displayName}
              </p>
              <p>
                <span className="text-zinc-500">Email:</span>{" "}
                {user?.email || "N/A"}
              </p>
              <p>
                <span className="text-zinc-500">Wins:</span> {wins}
              </p>
              <p>
                <span className="text-zinc-500">Losses:</span> {losses}
              </p>
              <p>
                <span className="text-zinc-500">Draws:</span> {draws}
              </p>
              <p>
                <span className="text-zinc-500">Total Matches:</span>{" "}
                {totalMatches}
              </p>
              <p>
                <span className="text-zinc-500">Win Rate:</span> {winRate}%
              </p>
            </div>

            <div className="mt-6">
              <div className="h-3 w-full overflow-hidden rounded-full bg-zinc-800">
                <div
                  className="h-full rounded-full bg-cyan-400 transition-all duration-500"
                  style={{ width: `${winRate}%` }}
                />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-cyan-500/20 bg-zinc-900 p-6 lg:col-span-2">
            <h3 className="mb-4 text-xl font-semibold text-cyan-400">
              Latest Wallet Address
            </h3>

            <div className="rounded-xl border border-zinc-800 bg-black/40 p-4">
              <p className="text-xs text-zinc-500">Saved From Latest Match</p>
              <p className="mt-2 break-all text-sm font-semibold text-cyan-400">
                {latestWalletAddress || "Wallet not connected"}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-4">
              <Link
                to="/tic-tac-toe"
                className="rounded-lg bg-cyan-400 px-5 py-3 font-semibold text-black transition hover:opacity-90"
              >
                Play Tic Tac Toe
              </Link>

              <Link
                to="/history"
                className="rounded-lg border border-cyan-400 px-5 py-3 font-semibold text-cyan-400 transition hover:bg-cyan-400 hover:text-black"
              >
                View Full History
              </Link>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-cyan-500/20 bg-zinc-900 p-6">
          <h3 className="mb-6 text-xl font-semibold text-cyan-400">
            Recent Matches
          </h3>

          {loading ? (
            <p className="text-zinc-400">Loading matches...</p>
          ) : recentMatches.length === 0 ? (
            <p className="text-zinc-400">No matches played yet.</p>
          ) : (
            <div className="space-y-4">
              {recentMatches.map((match) => {
                const winnerName = match.winner?.toLowerCase?.() || "";

                const resultText = match.draw
                  ? "DRAW"
                  : winnerName === username
                  ? "WIN"
                  : "LOSS";

                const resultStyle = match.draw
                  ? "bg-yellow-500/20 text-yellow-400"
                  : winnerName === username
                  ? "bg-green-500/20 text-green-400"
                  : "bg-red-500/20 text-red-400";

                return (
                  <div
                    key={match._id || match.id}
                    className="rounded-xl border border-zinc-800 bg-black/40 p-5"
                  >
                    <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                      <div>
                        <p className="text-lg font-semibold text-white">
                          {match.player1} vs {match.player2}
                        </p>
                        <p className="mt-1 text-sm text-cyan-400">
                          Game: {match.game || "Tic Tac Toe"}
                        </p>
                      </div>

                      <div className="text-left lg:text-right">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${resultStyle}`}
                        >
                          {resultText}
                        </span>
                        <p className="mt-2 text-sm text-zinc-400">
                          {match.date}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 grid gap-3 md:grid-cols-3">
                      <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-4">
                        <p className="text-xs text-zinc-500">Player 1</p>
                        <p className="mt-1 font-medium text-white">
                          {match.player1}
                        </p>
                      </div>

                      <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-4">
                        <p className="text-xs text-zinc-500">Player 2</p>
                        <p className="mt-1 font-medium text-white">
                          {match.player2}
                        </p>
                      </div>

                      <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-4">
                        <p className="text-xs text-zinc-500">Result</p>
                        <p className="mt-1 font-medium text-white">
                          {match.draw ? "Draw" : match.winner}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 rounded-lg border border-zinc-800 bg-zinc-900 p-4">
                      <p className="mb-2 text-xs text-zinc-500">
                        Wallet Address
                      </p>
                      <p className="break-all text-sm text-cyan-400">
                        {match.walletAddress || "Wallet not connected"}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;