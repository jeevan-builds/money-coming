import { Request, Response } from "express";
import { GetHistoryParams } from "../../interface/server";
import { read } from "../../utilities/db-connection";

// export const getHistory = async ({
//     userId,
//     operatorId,
//     page = 1,
//     limit = 50,
// }: GetHistoryParams) => {
export const getHistory = async (req: Request, res: Response) => {
    const { userId, operatorId, p = 1, l = 50 } = req.query;

    let page = p ? Number(p) : 1
    let limit = l ? Number(l) : 1
    
    // console.log(userId, operatorId);
    if (!userId || !operatorId) {
        throw new Error("Missing required parameters: userId and operatorId");
    }

    const offset = (page - 1) * limit;

    const query = `
    SELECT round_id, user_id, operator_id, bet_amount, total_win_amount, (total_win_amount - bet_amount) AS net_result, created_at 
    FROM settlement
    WHERE user_id = ? 
    AND operator_id = ?   
    ORDER BY created_at DESC 
    LIMIT ? OFFSET ?
  `;

    const history = await read(query, [userId, operatorId, limit, offset]);

    history.forEach((record: any) => {
        record.created_at = new Date(record.created_at).toLocaleString("en-IN", {
            timeZone: "Asia/Kolkata"
        });
    });
    return res.status(200).json({
        "status": true,
        "message": "BETS HISTORY FETCHED SUCCESSFULLY",
        "data": history
    });
};