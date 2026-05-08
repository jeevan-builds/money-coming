import { Request, Response } from "express";
import { GetDetailsParams } from "../../interface/server"
import { read } from "../../utilities/db-connection";

// export const getDetails = async ({
//     userId,
//     operatorId,
//     roundId,
// }: GetDetailsParams) => {
export const getDetails = async (req: Request, res: Response) => {

    const { userId, operatorId, roundId } = req.query;
    if (!userId || !operatorId || !roundId) {
        throw new Error("Missing required parameters: userId, operatorId and roundId to get Bet details");
    }

    const query = `
        select round_id, user_id, operator_id, bet_amount, total_win_amount, (total_win_amount - bet_amount) AS net_result, special_prize, spin_result, final_result, reelWindow, created_at 
        FROM settlement
        WHERE user_id = ? 
        AND operator_id = ? 
        AND round_id = ?  
        ORDER BY created_at DESC
    `;

    const details = await read(query, [userId, operatorId, roundId]);

    return res.status(200).json({
        "status": true,
        "message": "BET DETAILS FETCHED SUCCESSFULLY",
        "data": details
    });
}