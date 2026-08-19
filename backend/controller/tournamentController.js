import Tournament from "../models/Tournament.js";

export const createTournament = async (req, res) => {
  try {
    const { name, game, maxPlayers, startDate, reward } = req.body;

    const tournament = await Tournament.create({
      name,
      game,
      maxPlayers,
      startDate,
      reward,
    });

    res.status(201).json({
      success: true,
      message: "Tournament created successfully",
      tournament,
    });
  } catch (error) {
    console.error("Create tournament error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create tournament",
      error: error.message,
    });
  }
};

export const getAllTournaments = async (req, res) => {
  try {
    const tournaments = await Tournament.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      tournaments,
    });
  } catch (error) {
    console.error("Get tournaments error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch tournaments",
      error: error.message,
    });
  }
};

export const joinTournament = async (req, res) => {
  try {
    const { tournamentId } = req.params;
    const { username, walletAddress } = req.body;

    const tournament = await Tournament.findById(tournamentId);

    if (!tournament) {
      return res.status(404).json({
        success: false,
        message: "Tournament not found",
      });
    }

    if (tournament.players.includes(username)) {
      return res.status(400).json({
        success: false,
        message: "Player already joined this tournament",
      });
    }

    if (tournament.players.length >= tournament.maxPlayers) {
      return res.status(400).json({
        success: false,
        message: "Tournament is full",
      });
    }

    tournament.players.push(username);

    if (walletAddress) {
      tournament.walletAddresses.push(walletAddress);
    }

    if (tournament.players.length === tournament.maxPlayers) {
      tournament.status = "Ongoing";
    }

    await tournament.save();

    res.status(200).json({
      success: true,
      message: "Joined tournament successfully",
      tournament,
    });
  } catch (error) {
    console.error("Join tournament error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to join tournament",
      error: error.message,
    });
  }
};

export const declareWinner = async (req, res) => {
  try {
    const { tournamentId } = req.params;
    const { winner, winnerWallet } = req.body;

    const tournament = await Tournament.findById(tournamentId);

    if (!tournament) {
      return res.status(404).json({
        success: false,
        message: "Tournament not found",
      });
    }

    tournament.winner = winner;
    tournament.winnerWallet = winnerWallet || "";
    tournament.status = "Completed";

    await tournament.save();

    res.status(200).json({
      success: true,
      message: "Winner declared successfully",
      tournament,
    });
  } catch (error) {
    console.error("Declare winner error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to declare winner",
      error: error.message,
    });
  }
};