import { Router } from "express";
import { spin } from "../controller/spin";
import { updateGameInfo } from "../services/game/game_service";

const router = Router();

// router.get('/info', updateGameInfo)
router.post('/spin', spin);

export default router;