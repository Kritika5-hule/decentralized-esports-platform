import mongoose from "mongoose";

const matchSchema = new mongoose.Schema(
  {
    player1: {
      type: String,
      required: true,
    },
    player2: {
      type: String,
      required: true,
    },
    winner: {
      type: String,
      default: "",
    },
    draw: {
      type: Boolean,
      default: false,
    },
    date: {
      type: String,
      default: () => new Date().toLocaleString(),
    },
    txHash: {
      type: String,
      default: "",
    },
     walletAddress: {
       type: String,
       default: "" 
    },
    game: {
      type: String,
      default: "Tic Tac Toe",
      
    },
  },
  { timestamps: true }
);

const Match = mongoose.model("Match", matchSchema);

export default Match;