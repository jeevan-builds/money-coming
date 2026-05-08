import { Request, Response } from "express";
import { executeSpin } from "../services/spin/spin_service";

export const spin = async (req: Request, res: Response) => {
    const user_id = req.query.user_id as string;
    const operatorId = req.query.operatorId as string;
    const sessionId = req.query.sessionId as string;

    const betAmount = req.body.betAmount;

    if (!user_id || !operatorId || !betAmount || !sessionId) {
        return res.status(200).json({ status: false, message: "USER_ID, OPERATOR_ID, SESSION_ID OR BET_AMOUNT IS MISSING" });
    }

    const result = await executeSpin(user_id, operatorId, sessionId, betAmount);
    res.status(200).json(result);
};