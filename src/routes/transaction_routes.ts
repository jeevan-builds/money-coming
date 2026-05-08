import express from "express";
import { getDetails } from "../services/db_transactions/bet_details";
import { getHistory } from "../services/db_transactions/bet_history";

const router = express.Router();

router.get('/bet-history', getHistory);

router.get('/bet-details', getDetails);

export default router;