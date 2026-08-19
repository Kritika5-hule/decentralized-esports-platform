import Match from "../models/Match.js";

export const saveMatch = async (req, res) => {
  try {
    const { player1, player2, winner, draw, date, txHash,walletAddress,game } = req.body;

    const newMatch = await Match.create({
      player1,
      player2,
      winner,
      draw,
      date,
      txHash,
      walletAddress,
      game,
    });

    res.status(201).json({
      success: true,
      message: "Match saved successfully",
      match: newMatch,
    });
  } catch (error) {
    console.error("ERROR:", error);
    res.status(500).json({
      success: false,
      message: "Failed to save match",
      error: error.message,
    });
  }
};

export const getAllMatches = async (req, res) => {
  try {
    const matches = await Match.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      matches,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch matches",
      error: error.message,
    });
  }
};

export const getLeaderboard = async (req, res) => {
  try {
    const leaderboard = await Match.aggregate([
      { $match: { draw: false, winner: { $ne: "" } } },
      {
        $group: {
          _id: "$winner",
          wins: { $sum: 1 },
        },
      },
      { $sort: { wins: -1 } },
    ]);

    res.status(200).json({
      success: true,
      leaderboard,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch leaderboard",
      error: error.message,
    });
  }
};