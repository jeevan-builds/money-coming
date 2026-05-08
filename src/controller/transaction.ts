import { Request, Response } from "express";

export const getBetHistory = async (req: Request, res: Response) => {
    try {
        const { userId, operatorId, page = '1', limit = '10' } = req.query;

        if (!userId || !operatorId) {
            return res.status(200).json({
                status: false,
                message: 'USER_ID AND OPERATOR_ID ARE REQUIRED',
                data: [],
            });
        }

        // const result = await 

        return res.status(200).json({
            status: true,
            //!
        });
    } catch (error: any) {
        console.error("Get Bets Error:", error);

        return res.status(200).json({
            status: false,
            message: error.message || 'SOMETHING WENT WRONG',
            data: [],
        });
    }
}