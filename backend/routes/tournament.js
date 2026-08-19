import express from "express";
import {
  createTournament,
  getAllTournaments,
  joinTournament,
  declareWinner,
} from "../controller/tournamentController.js";

const router = express.Router();

router.post("/create", createTournament);
router.get("/all", getAllTournaments);
router.post("/join/:tournamentId", joinTournament);
router.post("/winner/:tournamentId", declareWinner);

export default router;