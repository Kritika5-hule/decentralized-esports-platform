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

type GameCountType = {
  game: string;
  count: number;
};

const MatchHistory = () => {
  const navigate = useNavigate();
  const user = getUser();

  const [matches, setMatches] = useState<MatchType[]>([]);
  const [loading, setLoading] = useState(true);

  const currentUsername = user?.username || user?.email || "Player";

  useEffect(() => {
    if (!isLoggedIn()) {
      navigate("/login", { replace: true });
      return;
    }

    const loadMatches = async () => {
      try {
        const res = await fetch(`${API_BASE}/match/all`);
        const data = await res.json();

        if (!data?.success) {
          setMatches([]);
          return;
        }

        const allMatches: MatchType[] = Array.isArray(data.matches)
          ? data.matches
          : [];

        setMatches(allMatches);
      } catch (error) {
        console.error("Failed to load history:", error);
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

  const sortedMatches = useMemo(() => {
    return [...matches].sort((a, b) => {
      const aTime = new Date(a.createdAt || a.date || "").getTime();
      const bTime = new Date(b.createdAt || b.date || "").getTime();
      return bTime - aTime;
    });
  }, [matches]);

  const myMatches = useMemo(() => {
    return sortedMatches.filter(
      (match) =>
        match.player1 === currentUsername || match.player2 === currentUsername
    );
  }, [sortedMatches, currentUsername]);

  const totalMatches = myMatches.length;

  const totalWins = myMatches.filter(
    (match) => !match.draw && match.winner === currentUsername
  ).length;

  const totalDraws = myMatches.filter((match) => match.draw === true).length;

  const totalLosses = myMatches.filter(
    (match) =>
      !match.draw &&
      !!match.winner &&
      match.winner !== currentUsername
  ).length;

  const gameCounts: GameCountType[] = useMemo(() => {
    const counts: Record<string, number> = {};

    myMatches.forEach((match) => {
      const gameName = match.game || "Tic Tac Toe";
      counts[gameName] = (counts[gameName] || 0) + 1;
    });

    return Object.entries(counts)
      .map(([game, count]) => ({ game, count }))
      .sort((a, b) => b.count - a.count);
  }, [myMatches]);

  const handleLogout = () => {
    logoutUser();
    navigate("/", { replace: true });
  };

  return (
    <div className="min-h-screen bg-black text-white px-4 py-28">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-4xl font-bold text-cyan-400">Match History</h1>
            <p className="mt-2 text-zinc-400">
              Your complete gameplay history, match stats, and wallet details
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

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5 mb-10">
          <div className="rounded-2xl border border-cyan-500/20 bg-zinc-900 p-6">
            <p className="text-zinc-400 text-sm">Player</p>
            <h2 className="text-2xl font-bold mt-2 text-white">
              {currentUsername}
            </h2>
          </div>

          <div className="rounded-2xl border border-cyan-500/20 bg-zinc-900 p-6">
            <p className="text-zinc-400 text-sm">Total Matches</p>
            <h2 className="text-3xl font-bold mt-2 text-cyan-400">
              {totalMatches}
            </h2>
          </div>

          <div className="rounded-2xl border border-green-500/20 bg-green-950 p-6">
            <p className="text-zinc-300 text-sm">Wins</p>
            <h2 className="text-3xl font-bold mt-2 text-green-400">
              {totalWins}
            </h2>
          </div>

          <div className="rounded-2xl border border-red-500/20 bg-red-950 p-6">
            <p className="text-zinc-300 text-sm">Losses</p>
            <h2 className="text-3xl font-bold mt-2 text-red-400">
              {totalLosses}
            </h2>
          </div>

          <div className="rounded-2xl border border-yellow-500/20 bg-yellow-950 p-6">
            <p className="text-zinc-300 text-sm">Draws</p>
            <h2 className="text-3xl font-bold mt-2 text-yellow-400">
              {totalDraws}
            </h2>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3 mb-10">
          <div className="rounded-2xl border border-cyan-500/20 bg-zinc-900 p-6 lg:col-span-1">
            <h2 className="text-2xl font-semibold text-cyan-400 mb-5">
              Game Count
            </h2>

            {loading ? (
              <p className="text-zinc-400">Loading game stats...</p>
            ) : gameCounts.length === 0 ? (
              <p className="text-zinc-400">No game data available.</p>
            ) : (
              <div className="space-y-4">
                {gameCounts.map((item, index) => (
                  <div
                    key={`${item.game}-${index}`}
                    className="rounded-xl border border-zinc-800 bg-black/40 p-4"
                  >
                    <p className="text-sm text-zinc-500">Game</p>
                    <p className="mt-1 text-lg font-semibold text-white">
                      {item.game}
                    </p>
                    <p className="mt-2 text-sm text-cyan-400">
                      Played {item.count} time{item.count > 1 ? "s" : ""}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-cyan-500/20 bg-zinc-900 p-6 lg:col-span-2">
            <h2 className="text-2xl font-semibold text-cyan-400 mb-5">
              Match Summary
            </h2>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-zinc-800 bg-black/40 p-5">
                <p className="text-sm text-zinc-500">Most Played Game</p>
                <p className="mt-2 text-xl font-bold text-white">
                  {gameCounts[0]?.game || "No games yet"}
                </p>
              </div>

              <div className="rounded-xl border border-zinc-800 bg-black/40 p-5">
                <p className="text-sm text-zinc-500">Times Played</p>
                <p className="mt-2 text-xl font-bold text-cyan-400">
                  {gameCounts[0]?.count || 0}
                </p>
              </div>

              <div className="rounded-xl border border-zinc-800 bg-black/40 p-5">
                <p className="text-sm text-zinc-500">Win Percentage</p>
                <p className="mt-2 text-xl font-bold text-green-400">
                  {totalMatches > 0
                    ? `${((totalWins / totalMatches) * 100).toFixed(1)}%`
                    : "0.0%"}
                </p>
              </div>

              <div className="rounded-xl border border-zinc-800 bg-black/40 p-5">
                <p className="text-sm text-zinc-500">Current Status</p>
                <p className="mt-2 text-xl font-bold text-yellow-400">
                  {totalMatches === 0
                    ? "No Matches"
                    : totalWins >= totalLosses
                    ? "Strong Form"
                    : "Needs Recovery"}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-cyan-500/20 bg-zinc-900 p-6">
          <h2 className="text-2xl font-semibold text-cyan-400 mb-6">
            Played Matches Timeline
          </h2>

          {loading ? (
            <p className="text-zinc-400">Loading history...</p>
          ) : myMatches.length === 0 ? (
            <p className="text-zinc-400">No match history found.</p>
          ) : (
            <div className="space-y-4">
              {myMatches.map((match, index) => {
                const isWinner = !match.draw && match.winner === currentUsername;
                const isLoss =
                  !match.draw &&
                  !!match.winner &&
                  match.winner !== currentUsername;

                const resultText = match.draw
                  ? "DRAW"
                  : isWinner
                  ? "WIN"
                  : isLoss
                  ? "LOSS"
                  : "COMPLETED";

                const resultStyle = match.draw
                  ? "bg-yellow-500/20 text-yellow-400"
                  : isWinner
                  ? "bg-green-500/20 text-green-400"
                  : isLoss
                  ? "bg-red-500/20 text-red-400"
                  : "bg-cyan-500/20 text-cyan-400";

                return (
                  <div
                    key={match._id || match.id || index}
                    className="rounded-2xl border border-zinc-800 bg-black/40 p-5"
                  >
                    <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
                      <div>
                        <h3 className="text-xl font-bold text-white">
                          {match.player1} vs {match.player2}
                        </h3>

                        <div className="flex flex-wrap gap-2 mt-2">
                          <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-300">
                            Game: {match.game || "Tic Tac Toe"}
                          </span>

                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${resultStyle}`}
                          >
                            {resultText}
                          </span>
                        </div>
                      </div>

                      <div className="text-left xl:text-right">
                        <p className="text-sm text-zinc-400">Played On</p>
                        <p className="text-white font-medium mt-1">
                          {match.date}
                        </p>
                      </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-3 mt-5">
                      <div className="rounded-xl bg-zinc-900 border border-zinc-800 p-4">
                        <p className="text-xs text-zinc-500">Player 1</p>
                        <p className="text-lg font-semibold text-white mt-1">
                          {match.player1}
                        </p>
                      </div>

                      <div className="rounded-xl bg-zinc-900 border border-zinc-800 p-4">
                        <p className="text-xs text-zinc-500">Player 2</p>
                        <p className="text-lg font-semibold text-white mt-1">
                          {match.player2}
                        </p>
                      </div>

                      <div className="rounded-xl bg-zinc-900 border border-zinc-800 p-4">
                        <p className="text-xs text-zinc-500">Match Result</p>
                        <p className="text-lg font-semibold mt-1 text-white">
                          {match.draw ? "Draw" : match.winner}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 rounded-xl border border-zinc-800 bg-zinc-900 p-4">
                      <p className="text-xs text-zinc-500 mb-2">Wallet Address</p>
                      <p className="text-sm text-cyan-400 break-all">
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

export default MatchHistory;