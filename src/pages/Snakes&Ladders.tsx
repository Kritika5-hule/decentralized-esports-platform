import { useEffect, useMemo, useState } from "react";
import { getUser } from "@/lib/storage";
import API_BASE from "@/lib/api";

const snakes: Record<number, number> = {
  16: 6,
  47: 26,
  49: 11,
  56: 53,
  62: 19,
  64: 60,
  87: 24,
  93: 73,
  95: 75,
  98: 78,
};

const ladders: Record<number, number> = {
  1: 38,
  4: 14,
  9: 31,
  21: 42,
  28: 84,
  36: 44,
  51: 67,
  71: 91,
  80: 100,
};

const SnakesAndLadders = () => {
  const user = getUser();
  const player1Name = user?.username || "Player 1";
  const player2Name = "Player 2";

  const [player1Pos, setPlayer1Pos] = useState(0);
  const [player2Pos, setPlayer2Pos] = useState(0);
  const [isPlayer1Turn, setIsPlayer1Turn] = useState(true);
  const [dice, setDice] = useState<number | null>(null);
  const [status, setStatus] = useState("Roll the dice to start the game.");
  const [winner, setWinner] = useState("");
  const [saved, setSaved] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const board = useMemo(() => {
    const cells = [];
    for (let row = 9; row >= 0; row--) {
      const start = row * 10 + 1;
      const nums = Array.from({ length: 10 }, (_, i) => start + i);
      if ((9 - row) % 2 === 1) nums.reverse();
      cells.push(...nums);
    }
    return cells;
  }, []);

  const movePlayer = (currentPos: number, rolled: number) => {
    let newPos = currentPos + rolled;

    if (newPos > 100) return currentPos;

    if (ladders[newPos]) {
      const jumpedTo = ladders[newPos];
      setStatus(`Ladder! ${newPos} → ${jumpedTo}`);
      return jumpedTo;
    }

    if (snakes[newPos]) {
      const slippedTo = snakes[newPos];
      setStatus(`Snake! ${newPos} → ${slippedTo}`);
      return slippedTo;
    }

    return newPos;
  };

  const handleRollDice = () => {
    if (winner || isSaving) return;

    const rolled = Math.floor(Math.random() * 6) + 1;
    setDice(rolled);

    if (isPlayer1Turn) {
      const newPos = movePlayer(player1Pos, rolled);
      setPlayer1Pos(newPos);

      if (newPos === 100) {
        setWinner(player1Name);
        setStatus(`${player1Name} wins the game!`);
        return;
      }

      setStatus(`${player1Name} rolled ${rolled}`);
    } else {
      const newPos = movePlayer(player2Pos, rolled);
      setPlayer2Pos(newPos);

      if (newPos === 100) {
        setWinner(player2Name);
        setStatus(`${player2Name} wins the game!`);
        return;
      }

      setStatus(`${player2Name} rolled ${rolled}`);
    }

    setIsPlayer1Turn((prev) => !prev);
  };

  useEffect(() => {
    const saveGame = async () => {
      if (winner && !saved) {
        try {
          setIsSaving(true);

          const res = await fetch(`${API_BASE}/match/save`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              player1: player1Name,
              player2: player2Name,
              winner,
              draw: false,
              date: new Date().toLocaleString(),
              game: "Snakes & Ladders",
              txHash: "",
            }),
          });

          const data = await res.json();

          if (!res.ok) {
            throw new Error(data.message || "Failed to save match");
          }

          setSaved(true);
        } catch (error) {
          console.error("Failed to save Snakes & Ladders match:", error);
        } finally {
          setIsSaving(false);
        }
      }
    };

    saveGame();
  }, [winner, saved, player1Name, player2Name]);

  const handleReset = () => {
    setPlayer1Pos(0);
    setPlayer2Pos(0);
    setIsPlayer1Turn(true);
    setDice(null);
    setStatus("Roll the dice to start the game.");
    setWinner("");
    setSaved(false);
    setIsSaving(false);
  };

  return (
    <div className="min-h-screen bg-black text-white px-4 py-28">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-cyan-400 mb-3">
          Snakes & Ladders Arena
        </h1>

        <p className="text-center text-zinc-400 mb-8">
          Roll the dice, climb ladders, avoid snakes.
        </p>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 rounded-2xl border border-cyan-500/20 bg-zinc-900 p-4">
            <div className="grid grid-cols-10 gap-1">
              {board.map((cell) => {
                const isP1 = player1Pos === cell;
                const isP2 = player2Pos === cell;
                const isSnake = snakes[cell];
                const isLadder = ladders[cell];

                return (
                  <div
                    key={cell}
                    className="aspect-square rounded-md border border-zinc-800 bg-black/40 text-xs p-1 relative flex items-start justify-start"
                  >
                    <span className="text-zinc-400">{cell}</span>

                    {isSnake && (
                      <span className="absolute bottom-1 left-1 text-[10px] text-red-400">
                        S
                      </span>
                    )}

                    {isLadder && (
                      <span className="absolute bottom-1 right-1 text-[10px] text-green-400">
                        L
                      </span>
                    )}

                    <div className="absolute inset-0 flex items-center justify-center gap-1">
                      {isP1 && (
                        <span className="h-3 w-3 rounded-full bg-cyan-400" />
                      )}
                      {isP2 && (
                        <span className="h-3 w-3 rounded-full bg-yellow-400" />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-cyan-500/20 bg-zinc-900 p-6">
              <h3 className="text-xl font-semibold text-cyan-400 mb-4">
                Players
              </h3>
              <div className="space-y-3 text-zinc-300">
                <p>
                  <span className="text-zinc-500">Player 1:</span> {player1Name}
                </p>
                <p>
                  <span className="text-zinc-500">Position:</span> {player1Pos}
                </p>
                <p>
                  <span className="text-zinc-500">Player 2:</span> {player2Name}
                </p>
                <p>
                  <span className="text-zinc-500">Position:</span> {player2Pos}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-cyan-500/20 bg-zinc-900 p-6">
              <h3 className="text-xl font-semibold text-cyan-400 mb-4">
                Game Status
              </h3>

              <p className="text-zinc-300 mb-3">{status}</p>

              <p className="text-zinc-400">
                Current Turn:{" "}
                <span className="text-cyan-400 font-semibold">
                  {winner ? "Game Over" : isPlayer1Turn ? player1Name : player2Name}
                </span>
              </p>

              {dice && (
                <p className="mt-2 text-zinc-400">
                  Last Dice Roll: <span className="text-cyan-400">{dice}</span>
                </p>
              )}

              {winner && (
                <p className="mt-3 text-lg font-semibold text-green-400">
                  Winner: {winner}
                </p>
              )}

              {isSaving && (
                <p className="mt-3 text-sm text-cyan-400">
                  Saving match result...
                </p>
              )}
            </div>

            <div className="rounded-2xl border border-cyan-500/20 bg-zinc-900 p-6">
              <h3 className="text-xl font-semibold text-cyan-400 mb-4">
                Actions
              </h3>

              <div className="flex flex-col gap-3">
                <button
                  onClick={handleRollDice}
                  disabled={!!winner || isSaving}
                  className="rounded-lg bg-cyan-400 px-6 py-3 font-semibold text-black hover:opacity-90 transition disabled:opacity-50"
                >
                  Roll Dice
                </button>

                <button
                  onClick={handleReset}
                  className="rounded-lg border border-cyan-400 px-6 py-3 text-cyan-400 hover:bg-cyan-400 hover:text-black transition"
                >
                  New Match
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-cyan-500/20 bg-zinc-900 p-6">
              <h3 className="text-xl font-semibold text-cyan-400 mb-4">
                Legend
              </h3>
              <p className="text-zinc-300">Green L = Ladder</p>
              <p className="text-zinc-300">Red S = Snake</p>
              <p className="text-zinc-300">Cyan Dot = Player 1</p>
              <p className="text-zinc-300">Yellow Dot = Player 2</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SnakesAndLadders;