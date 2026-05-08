import { Router } from "express";
import { disconnectPlayerRequest, getPlayerInfo } from "../controller/player";

const router = Router();

router.get('/info', getPlayerInfo);
router.post('/disconnect', disconnectPlayerRequest);

export default router;