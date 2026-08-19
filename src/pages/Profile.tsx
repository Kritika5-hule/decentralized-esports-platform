import { getUser, getMatches, isLoggedIn } from "@/lib/storage";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const navigate = useNavigate();
  const user = getUser();
  const matches = getMatches();

  useEffect(() => {
    if (!isLoggedIn()) {
      navigate("/login");
    }
  }, [navigate]);

  const wins = matches.filter((match) => match.winner === user?.username).length;
  const draws = matches.filter((match) => match.draw).length;
  const totalMatches = matches.length;
  const losses = totalMatches - wins - draws;

  const getBadge = () => {
    if (wins >= 20) return "Gold Player";
    if (wins >= 10) return "Silver Player";
    if (wins >= 5) return "Bronze Player";
    return "Beginner";
  };

  return (
    <div className="min-h-screen bg-black text-white px-4 py-28">
      <div className="max-w-4xl mx-auto rounded-2xl border border-cyan-500/20 bg-zinc-900 p-8">
        <h1 className="text-4xl font-bold text-cyan-400 mb-8">Profile</h1>

        <div className="space-y-4 text-lg">
          <p><span className="text-zinc-500">Username:</span> {user?.username || "N/A"}</p>
          <p><span className="text-zinc-500">Email:</span> {user?.email || "N/A"}</p>
          <p><span className="text-zinc-500">Total Matches:</span> {totalMatches}</p>
          <p><span className="text-zinc-500">Wins:</span> {wins}</p>
          <p><span className="text-zinc-500">Losses:</span> {losses}</p>
          <p><span className="text-zinc-500">Draws:</span> {draws}</p>
          <p><span className="text-zinc-500">Player Badge:</span> {getBadge()}</p>
        </div>
      </div>
    </div>
  );
};

export default Profile;