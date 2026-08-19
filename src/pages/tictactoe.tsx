import { useEffect, useState } from "react";
import API_BASE from "@/lib/api";
import { getUser } from "@/lib/storage";

type CellValue = "X" | "O" | null;

declare global {
  interface Window {
    ethereum?: any;
  }
}

const winningPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const TicTacToe = () => {
  const user = getUser();
  const currentUser = (user?.username || user?.email || "player").toLowerCase();

  const [board, setBoard] = useState<CellValue[]>(Array(9).fill(null));
  const [status, setStatus] = useState("Your turn");
  const [walletAddress, setWalletAddress] = useState("");
  const [matchFinished, setMatchFinished] = useState(false);
  const [savingMatch, setSavingMatch] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const [isPlayerTurn, setIsPlayerTurn] = useState(true);

  const calculateWinner = (cells: CellValue[]) => {
    for (const [a, b, c] of winningPatterns) {
      if (cells[a] && cells[a] === cells[b] && cells[a] === cells[c]) {
        return cells[a];
      }
    }
    return null;
  };

  const getEmptyCells = (cells: CellValue[]) => {
    return cells
      .map((cell, index) => (cell === null ? index : null))
      .filter((value): value is number => value !== null);
  };

  const requestWalletAfterGame = async () => {
    try {
      if (!window.ethereum) {
        alert("MetaMask not found");
        return "";
      }

      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });

      const account = accounts?.[0] || "";
      setWalletAddress(account);
      return account;
    } catch (error) {
      console.error("Wallet connection failed:", error);
      return "";
    }
  };

  const saveMatch = async (
  winnerName: string,
  isDraw: boolean,
  connectedWallet: string
) => {
  try {
    const payload = {
      player1: currentUser.toLowerCase(),   
      player2: "bot",                       
      winner: winnerName.toLowerCase(),     
      draw: isDraw,                         
      date: new Date().toLocaleString(),
      walletAddress: connectedWallet || "",
      game: "Tic Tac Toe",
    };

    console.log("Sending match:", payload);

    const res = await fetch(`${API_BASE}/match/save`, {   
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json();

    console.log("Response:", data);

    if (res.ok && data?.success) {
      setSaveMessage("Match saved successfully");
    } else {
      setSaveMessage("Match save failed");
    }
  } catch (error) {
    console.error("Save error:", error);
    setSaveMessage("Match save failed");
  }
};
  const finishMatch = async (
    winnerName: string,
    isDraw: boolean,
    message: string
  ) => {
    setMatchFinished(true);
    setStatus(message);
    setSavingMatch(true);

    const connectedWallet = await requestWalletAfterGame();
    await saveMatch(winnerName, isDraw, connectedWallet);

    setSavingMatch(false);
  };

  const processBoardAfterMove = async (updatedBoard: CellValue[], movedBy: "player" | "bot") => {
    const winner = calculateWinner(updatedBoard);

    if (winner) {
      if (winner === "X") {
        await finishMatch(currentUser, false, "You won!");
      } else {
        await finishMatch("bot", false, "Bot won!");
      }
      return true;
    }

    const isDraw = updatedBoard.every((cell) => cell !== null);
    if (isDraw) {
      await finishMatch("", true, "Match Draw!");
      return true;
    }

    if (movedBy === "player") {
      setStatus("Bot turn");
      setIsPlayerTurn(false);
    } else {
      setStatus("Your turn");
      setIsPlayerTurn(true);
    }

    return false;
  };

  const handlePlayerMove = async (index: number) => {
    if (!isPlayerTurn || board[index] || matchFinished || savingMatch) return;

    const updatedBoard = [...board];
    updatedBoard[index] = "X";
    setBoard(updatedBoard);

    const ended = await processBoardAfterMove(updatedBoard, "player");
    if (ended) return;
  };

  useEffect(() => {
    if (matchFinished || savingMatch || isPlayerTurn) return;

    const timer = setTimeout(async () => {
      setBoard((prevBoard) => {
        const emptyCells = getEmptyCells(prevBoard);
        if (emptyCells.length === 0) return prevBoard;

        const randomIndex =
          emptyCells[Math.floor(Math.random() * emptyCells.length)];

        const updatedBoard = [...prevBoard];
        updatedBoard[randomIndex] = "O";

        setTimeout(() => {
          processBoardAfterMove(updatedBoard, "bot");
        }, 0);

        return updatedBoard;
      });
    }, 700);

    return () => clearTimeout(timer);
  }, [isPlayerTurn, matchFinished, savingMatch]);

  const resetBoard = () => {
    setBoard(Array(9).fill(null));
    setStatus("Your turn");
    setWalletAddress("");
    setMatchFinished(false);
    setSavingMatch(false);
    setSaveMessage("");
    setIsPlayerTurn(true);
  };

  return (
    <div className="min-h-screen bg-black text-white px-4 py-24">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-cyan-400">Tic Tac Toe Arena</h1>
          <p className="mt-2 text-zinc-400">
            Complete the game, then connect MetaMask to save wallet address
          </p>
        </div>

        <div className="mb-6 flex flex-wrap justify-center gap-4">
          <button
            onClick={resetBoard}
            className="rounded-lg border border-cyan-400 px-5 py-3 font-semibold text-cyan-400 hover:bg-cyan-400 hover:text-black transition"
          >
            Reset Board
          </button>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-cyan-500/20 bg-zinc-900 p-6">
            <h2 className="mb-4 text-xl font-semibold text-cyan-400">
              Game Board
            </h2>

            <div className="grid grid-cols-3 gap-3">
              {board.map((cell, index) => (
                <button
                  key={index}
                  onClick={() => handlePlayerMove(index)}
                  disabled={!isPlayerTurn || !!cell || matchFinished || savingMatch}
                  className="h-24 rounded-xl border border-cyan-500/20 bg-black/40 text-3xl font-bold text-white transition hover:border-cyan-400 hover:bg-cyan-400/10 disabled:cursor-not-allowed disabled:opacity-80"
                >
                  {cell}
                </button>
              ))}
            </div>

            {matchFinished && saveMessage && (
              <div
                className={`mt-5 rounded-xl border p-4 text-center font-semibold ${
                  saveMessage.toLowerCase().includes("success")
                    ? "border-green-500/20 bg-green-500/10 text-green-400"
                    : "border-red-500/20 bg-red-500/10 text-red-400"
                }`}
              >
                {saveMessage}
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-cyan-500/20 bg-zinc-900 p-6">
            <h2 className="mb-4 text-xl font-semibold text-cyan-400">
              Match Status
            </h2>

            <div className="space-y-4">
              <div className="rounded-xl border border-zinc-800 bg-black/40 p-4">
                <p className="text-xs text-zinc-500">Player</p>
                <p className="mt-1 text-lg font-semibold text-white">
                  {currentUser}
                </p>
              </div>

              <div className="rounded-xl border border-zinc-800 bg-black/40 p-4">
                <p className="text-xs text-zinc-500">Status</p>
                <p className="mt-1 text-lg font-semibold text-cyan-400">
                  {savingMatch ? "Connecting wallet and saving match..." : status}
                </p>
              </div>

              <div className="rounded-xl border border-zinc-800 bg-black/40 p-4">
                <p className="text-xs text-zinc-500">Connected Wallet</p>
                <p className="mt-1 break-all text-sm text-cyan-400">
                  {walletAddress || "Wallet will appear after game ends"}
                </p>
              </div>

              <div className="rounded-xl border border-zinc-800 bg-black/40 p-4">
                <p className="text-xs text-zinc-500">Game</p>
                <p className="mt-1 text-lg font-semibold text-green-400">
                  Tic Tac Toe
                </p>
              </div>

              <div className="rounded-xl border border-zinc-800 bg-black/40 p-4">
                <p className="text-xs text-zinc-500">Opponent</p>
                <p className="mt-1 text-lg font-semibold text-white">Bot</p>
              </div>

              <div className="rounded-xl border border-zinc-800 bg-black/40 p-4">
                <p className="text-xs text-zinc-500">Your Symbol</p>
                <p className="mt-1 text-lg font-semibold text-white">X</p>
              </div>

              <div className="rounded-xl border border-zinc-800 bg-black/40 p-4">
                <p className="text-xs text-zinc-500">Bot Symbol</p>
                <p className="mt-1 text-lg font-semibold text-white">O</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TicTacToe;