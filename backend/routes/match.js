import express from "express";
import {
  saveMatch,
  getAllMatches,
  getLeaderboard,
} from "../controller/matchController.js";

const router = express.Router();

router.post("/save", saveMatch);
router.get("/all", getAllMatches);
router.get("/leaderboard", getLeaderboard);

export default router;