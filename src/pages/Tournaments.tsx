import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API_BASE from "@/lib/api";
import { getUser } from "@/lib/storage";

type TournamentType = {
  _id: string;
  name: string;
  game: string;
  maxPlayers: number;
  players: string[];
  walletAddresses: string[];
  status: "Upcoming" | "Ongoing" | "Completed";
  winner?: string;
  winnerWallet?: string;
  startDate?: string;
  reward?: string;
};

const Tournaments = () => {
  const user = getUser();
  const username = user?.username || user?.email || "Player";

  const [tournaments, setTournaments] = useState<TournamentType[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const [formData, setFormData] = useState({
    name: "",
    game: "Tic Tac Toe",
    maxPlayers: 4,
    startDate: "",
    reward: "",
  });

  const fetchTournaments = async () => {
    try {
      const res = await fetch(`${API_BASE}/tournament/all`);
      const data = await res.json();

      if (data.success) {
        setTournaments(data.tournaments || []);
      } else {
        setTournaments([]);
      }
    } catch (error) {
      console.error("Failed to fetch tournaments:", error);
      setTournaments([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTournaments();
  }, []);

  const createTournament = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    try {
      const res = await fetch(`${API_BASE}/tournament/create`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        setFormData({
          name: "",
          game: "Tic Tac Toe",
          maxPlayers: 4,
          startDate: "",
          reward: "",
        });
        fetchTournaments();
      } else {
        alert(data.message || "Failed to create tournament");
      }
    } catch (error) {
      console.error("Create tournament failed:", error);
    }
  };

  const joinTournament = async (id: string) => {
    try {
      const res = await fetch(`${API_BASE}/tournament/join/${id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          walletAddress: "",
        }),
      });

      const data = await res.json();

      if (data.success) {
        fetchTournaments();
      } else {
        alert(data.message || "Failed to join tournament");
      }
    } catch (error) {
      console.error("Join tournament failed:", error);
    }
  };

  const declareWinner = async (id: string, winner: string) => {
    try {
      const res = await fetch(`${API_BASE}/tournament/winner/${id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          winner,
          winnerWallet: "",
        }),
      });

      const data = await res.json();

      if (data.success) {
        fetchTournaments();
      } else {
        alert(data.message || "Failed to declare winner");
      }
    } catch (error) {
      console.error("Declare winner failed:", error);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white px-4 py-28">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-4xl font-bold text-cyan-400">
              Tournament Arena
            </h1>
            <p className="mt-2 text-zinc-400">
              Create, join and manage esports tournaments
            </p>
          </div>

          <Link
            to="/tic-tac-toe"
            className="rounded-lg bg-cyan-400 px-4 py-2 font-semibold text-black"
          >
            Play Game
          </Link>
        </div>

        <form
          onSubmit={createTournament}
          className="mb-10 space-y-3 rounded-2xl border border-zinc-800 bg-zinc-900 p-6"
        >
          <h2 className="text-2xl font-semibold text-cyan-400">
            Create Tournament
          </h2>

          <input
            type="text"
            placeholder="Tournament Name"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
            className="w-full rounded-lg border border-zinc-700 bg-black/40 p-3"
            required
          />

          <input
            type="text"
            placeholder="Game Name"
            value={formData.game}
            onChange={(e) =>
              setFormData({ ...formData, game: e.target.value })
            }
            className="w-full rounded-lg border border-zinc-700 bg-black/40 p-3"
          />

          <input
            type="number"
            placeholder="Max Players"
            value={formData.maxPlayers}
            onChange={(e) =>
              setFormData({
                ...formData,
                maxPlayers: Number(e.target.value),
              })
            }
            className="w-full rounded-lg border border-zinc-700 bg-black/40 p-3"
            min={2}
            required
          />

          <input
            type="text"
            placeholder="Start Date"
            value={formData.startDate}
            onChange={(e) =>
              setFormData({ ...formData, startDate: e.target.value })
            }
            className="w-full rounded-lg border border-zinc-700 bg-black/40 p-3"
          />

          <input
            type="text"
            placeholder="Reward"
            value={formData.reward}
            onChange={(e) =>
              setFormData({ ...formData, reward: e.target.value })
            }
            className="w-full rounded-lg border border-zinc-700 bg-black/40 p-3"
          />

          <button
            type="submit"
            className="rounded-lg bg-cyan-400 px-4 py-2 font-semibold text-black"
          >
            Create Tournament
          </button>
        </form>

        {loading ? (
          <p className="text-zinc-400">Loading...</p>
        ) : tournaments.length === 0 ? (
          <p className="text-zinc-400">No tournaments found.</p>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {tournaments.map((t) => {
              const isJoined = t.players.includes(username);
              const isFull = t.players.length >= t.maxPlayers;

              return (
                <div
                  key={t._id}
                  className="rounded-2xl border border-zinc-700 bg-zinc-900 p-5"
                >
                  <h2 className="text-xl font-bold text-white">
                    {t.name}
                  </h2>

                  <p className="mt-2 text-cyan-400">Game: {t.game}</p>
                  <p className="mt-2 text-zinc-300">
                    Players: {t.players.length}/{t.maxPlayers}
                  </p>
                  <p className="mt-2 text-zinc-300">Status: {t.status}</p>
                  <p className="mt-2 text-zinc-400">
                    Start Date: {t.startDate || "N/A"}
                  </p>
                  <p className="mt-2 text-zinc-400">
                    Reward: {t.reward || "N/A"}
                  </p>

                  <button
                    onClick={() => joinTournament(t._id)}
                    disabled={isJoined || isFull}
                    className="mt-4 rounded-lg bg-cyan-400 px-3 py-2 font-semibold text-black disabled:bg-zinc-700 disabled:text-zinc-400"
                  >
                    {isJoined ? "Joined" : isFull ? "Tournament Full" : "Join"}
                  </button>

                  {t.players.length > 0 && t.status !== "Completed" && (
                    <button
                      onClick={() => declareWinner(t._id, t.players[0])}
                      className="ml-3 mt-4 rounded-lg border border-yellow-400 px-3 py-2 text-yellow-400"
                    >
                      Declare Winner
                    </button>
                  )}

                  {t.winner && (
                    <p className="mt-4 font-semibold text-green-400">
                      Winner: {t.winner}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Tournaments;