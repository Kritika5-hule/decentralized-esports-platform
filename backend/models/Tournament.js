import mongoose from "mongoose";

const tournamentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    game: {
      type: String,
      default: "Tic Tac Toe",
    },
    maxPlayers: {
      type: Number,
      required: true,
      default: 4,
    },
    players: {
      type: [String],
      default: [],
    },
    walletAddresses: {
      type: [String],
      default: [],
    },
    status: {
      type: String,
      enum: ["Upcoming", "Ongoing", "Completed"],
      default: "Upcoming",
    },
    winner: {
      type: String,
      default: "",
    },
    winnerWallet: {
      type: String,
      default: "",
    },
    startDate: {
      type: String,
      default: "",
    },
    reward: {
      type: String,
      default: "No reward declared",
    },
  },
  { timestamps: true }
);

const Tournament = mongoose.model("Tournament", tournamentSchema);

export default Tournament;