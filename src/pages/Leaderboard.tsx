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
  walletAddress?: string;
  game?: string;
  createdAt?: string;
};

type LeaderboardPlayer = {
  username: string;
  wins: number;
  losses: number;
  draws: number;
  totalMatches: number;
  winRate: string;
  walletAddress?: string;
};

const Leaderboard = () => {
  const navigate = useNavigate();
  const user = getUser();

  const [matches, setMatches] = useState<MatchType[]>([]);
  const [loading, setLoading] = useState(true);

  const currentUsername = (user?.username || user?.email || "Player").toLowerCase();
  const displayName = user?.username || user?.email || "Player";

  useEffect(() => {
    if (!isLoggedIn()) {
      navigate("/login", { replace: true });
      return;
    }

    const loadMatches = async () => {
      try {
        const res = await fetch(`${API_BASE}/match/all`);
        const data = await res.json();

        console.log("Leaderboard API Response:", data);

        if (!data?.success) {
          setMatches([]);
          return;
        }

        const allMatches: MatchType[] = Array.isArray(data.matches)
          ? data.matches
          : [];

        setMatches(allMatches);
      } catch (error) {
        console.error("Failed to load leaderboard matches:", error);
        setMatches([]);
      } finally {
        setLoading(false);
      }
    };

    loadMatches();
  }, [navigate]);

  if (!isLoggedIn()) {
    return <Navigate to="/login" replace />;
  }

  const leaderboardData = useMemo(() => {
    const playersMap: Record<
      string,
      {
        username: string;
        wins: number;
        losses: number;
        draws: number;
        totalMatches: number;
        walletAddress?: string;
      }
    > = {};

    matches.forEach((match) => {
      const p1 = match.player1?.toLowerCase?.() || "";
      const p2 = match.player2?.toLowerCase?.() || "";
      const winner = match.winner?.toLowerCase?.() || "";

      if (!p1 || !p2) return;

      if (!playersMap[p1]) {
        playersMap[p1] = {
          username: p1,
          wins: 0,
          losses: 0,
          draws: 0,
          totalMatches: 0,
          walletAddress: "",
        };
      }

      if (!playersMap[p2]) {
        playersMap[p2] = {
          username: p2,
          wins: 0,
          losses: 0,
          draws: 0,
          totalMatches: 0,
          walletAddress: "",
        };
      }

      playersMap[p1].totalMatches += 1;
      playersMap[p2].totalMatches += 1;

      if (!playersMap[p1].walletAddress && match.walletAddress) {
        playersMap[p1].walletAddress = match.walletAddress;
      }

      if (!playersMap[p2].walletAddress && match.walletAddress) {
        playersMap[p2].walletAddress = match.walletAddress;
      }

      if (match.draw) {
        playersMap[p1].draws += 1;
        playersMap[p2].draws += 1;
      } else if (winner) {
        if (winner === p1) {
          playersMap[p1].wins += 1;
          playersMap[p2].losses += 1;
        } else if (winner === p2) {
          playersMap[p2].wins += 1;
          playersMap[p1].losses += 1;
        }
      }
    });

    const formatted: LeaderboardPlayer[] = Object.values(playersMap).map((player) => ({
      username: player.username,
      wins: player.wins,
      losses: player.losses,
      draws: player.draws,
      totalMatches: player.totalMatches,
      winRate:
        player.totalMatches > 0
          ? ((player.wins / player.totalMatches) * 100).toFixed(1)
          : "0.0",
      walletAddress: player.walletAddress,
    }));

    return formatted.sort((a, b) => {
      if (b.wins !== a.wins) return b.wins - a.wins;
      if (Number(b.winRate) !== Number(a.winRate))
        return Number(b.winRate) - Number(a.winRate);
      if (b.totalMatches !== a.totalMatches)
        return b.totalMatches - a.totalMatches;
      return a.username.localeCompare(b.username);
    });
  }, [matches]);

  const totalPlayers = leaderboardData.length;
  const totalMatches = matches.length;
  const totalDrawMatches = matches.filter((m) => m.draw).length;

  const handleLogout = () => {
    logoutUser();
    navigate("/", { replace: true });
  };

  const formatName = (name: string) => {
    if (!name) return "Player";
    if (name === "bot") return "Bot";
    return name;
  };

  return (
    <div className="min-h-screen bg-black text-white px-4 py-28">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-4xl font-bold text-cyan-400">Leaderboard</h1>
            <p className="mt-2 text-zinc-400">
              Ranked players based on wins, losses, draws and overall performance
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/dashboard"
              className="rounded-lg border border-cyan-400 px-5 py-2 text-cyan-400 hover:bg-cyan-400 hover:text-black transition"
            >
              Dashboard
            </Link>

            <Link
              to="/history"
              className="rounded-lg border border-cyan-400 px-5 py-2 text-cyan-400 hover:bg-cyan-400 hover:text-black transition"
            >
              Match History
            </Link>

            <Link
              to="/tic-tac-toe"
              className="rounded-lg bg-cyan-400 px-5 py-2 font-semibold text-black transition hover:opacity-90"
            >
              Play Game
            </Link>

            <button
              onClick={handleLogout}
              className="rounded-lg border border-red-500 px-5 py-2 text-red-400 hover:bg-red-500 hover:text-white transition"
            >
              Logout
            </button>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-10">
          <div className="rounded-2xl border border-cyan-500/20 bg-zinc-900 p-6">
            <p className="text-zinc-400 text-sm">Total Players</p>
            <h2 className="text-3xl font-bold mt-2 text-cyan-400">
              {totalPlayers}
            </h2>
          </div>

          <div className="rounded-2xl border border-green-500/20 bg-zinc-900 p-6">
            <p className="text-zinc-400 text-sm">Total Matches</p>
            <h2 className="text-3xl font-bold mt-2 text-green-400">
              {totalMatches}
            </h2>
          </div>

          <div className="rounded-2xl border border-yellow-500/20 bg-zinc-900 p-6">
            <p className="text-zinc-400 text-sm">Draw Matches</p>
            <h2 className="text-3xl font-bold mt-2 text-yellow-400">
              {totalDrawMatches}
            </h2>
          </div>

          <div className="rounded-2xl border border-purple-500/20 bg-zinc-900 p-6">
            <p className="text-zinc-400 text-sm">Current User</p>
            <h2 className="text-2xl font-bold mt-2 text-purple-400 break-all">
              {displayName}
            </h2>
          </div>
        </div>

        <div className="rounded-2xl border border-cyan-500/20 bg-zinc-900 p-6">
          <h2 className="text-2xl font-semibold text-cyan-400 mb-6">
            Player Rankings
          </h2>

          {loading ? (
            <p className="text-zinc-400">Loading leaderboard...</p>
          ) : leaderboardData.length === 0 ? (
            <p className="text-zinc-400">No leaderboard data found.</p>
          ) : (
            <div className="space-y-4">
              {leaderboardData.map((player, index) => {
                const isCurrentUser = player.username === currentUsername;

                return (
                  <div
                    key={player.username}
                    className={`rounded-2xl border p-5 ${
                      isCurrentUser
                        ? "border-cyan-400/40 bg-cyan-400/5"
                        : "border-zinc-800 bg-black/40"
                    }`}
                  >
                    <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-5">
                      <div className="flex items-start gap-4">
                        <div className="h-14 min-w-14 rounded-xl border border-cyan-400/20 bg-cyan-400/10 flex items-center justify-center text-cyan-400 font-bold text-lg">
                          #{index + 1}
                        </div>

                        <div>
                          <h3 className="text-xl font-bold text-white break-all">
                            {formatName(player.username)}
                          </h3>

                          {isCurrentUser && (
                            <p className="mt-2 inline-block rounded-full bg-cyan-400/10 px-3 py-1 text-xs text-cyan-300 border border-cyan-400/20">
                              Current User
                            </p>
                          )}

                          {player.walletAddress && (
                            <p className="mt-2 break-all text-xs text-zinc-500">
                              Wallet:{" "}
                              <span className="text-cyan-400">
                                {player.walletAddress}
                              </span>
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                        <div className="rounded-xl bg-zinc-900 border border-zinc-800 px-4 py-3">
                          <p className="text-xs text-zinc-500">Wins</p>
                          <p className="mt-1 text-lg font-bold text-green-400">
                            {player.wins}
                          </p>
                        </div>

                        <div className="rounded-xl bg-zinc-900 border border-zinc-800 px-4 py-3">
                          <p className="text-xs text-zinc-500">Losses</p>
                          <p className="mt-1 text-lg font-bold text-red-400">
                            {player.losses}
                          </p>
                        </div>

                        <div className="rounded-xl bg-zinc-900 border border-zinc-800 px-4 py-3">
                          <p className="text-xs text-zinc-500">Draws</p>
                          <p className="mt-1 text-lg font-bold text-yellow-400">
                            {player.draws}
                          </p>
                        </div>

                        <div className="rounded-xl bg-zinc-900 border border-zinc-800 px-4 py-3">
                          <p className="text-xs text-zinc-500">Matches</p>
                          <p className="mt-1 text-lg font-bold text-white">
                            {player.totalMatches}
                          </p>
                        </div>

                        <div className="rounded-xl bg-zinc-900 border border-zinc-800 px-4 py-3">
                          <p className="text-xs text-zinc-500">Win Rate</p>
                          <p className="mt-1 text-lg font-bold text-cyan-400">
                            {player.winRate}%
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5">
                      <div className="h-2 w-full rounded-full bg-zinc-800 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-cyan-400"
                          style={{ width: `${player.winRate}%` }}
                        />
                      </div>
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

export default Leaderboard;