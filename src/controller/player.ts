import { NextFunction, Request, Response } from "express";
import { getUserDataFromSource } from "../services/player/player_service";
import { extractUserIp } from "../services/spin/bet_service";
import { deleteCache, getCache, setCache } from "../utilities/redis_connection";
import { disconnectPlayer } from "../services/player/disconnect_service";
import { getGameInfo } from "../services/game/game_service";

export const getPlayerInfo = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const token = req.query.token as string;
        const game_id = req.query.game_id as string;

        if (!token || !game_id) {
            return res.status(400).json({  // was 200
                status: false,
                heading: 'ERROR',
                message: 'USER NOT FOUND, MISSING TOKEN OR GAME ID'
            });
        }

        const playerData = await getUserDataFromSource(token, game_id);

        if (!playerData) {
            return res.status(400).json({
                status: false,
                heading: 'ERROR',
                message: 'USER NOT FOUND'
            });
        }

        const ip = extractUserIp(req);

        const { user_id, operatorId, balance }= playerData;

        const sessionKey = `${operatorId}:${user_id}:${Date.now()}`;
        const activeSession = await getCache(`active_session:${playerData.id}`);

        if (!activeSession || activeSession !== sessionKey) {
            await deleteCache(`active_session:${playerData.id}`)
            await setCache(`active_session:${playerData.id}`, sessionKey);
        }
        
        console.log("Active session stored: ", activeSession)

        const displayData = {
            user_id: user_id,
            operatorId: operatorId,
            balance: balance,
            session_id: sessionKey
        };

        await setCache(playerData.id, JSON.stringify({ ...playerData, ip: ip }), 3600);

        res.status(200).json({
            status: true,
            data: {
                player_details: displayData,
                game_config: getGameInfo,
            }
        });

    } catch (error) {
        next(error);
    };
}

export const disconnectPlayerRequest = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { user_id, operatorId } = req.body;

        if (!user_id || !operatorId) {
            return res.status(400).json({
                status: false,
                heading: 'ERROR',
                message: 'USER_ID OR OPERATOR_ID MISSING'
            });
        }

        const disconnectResult = await disconnectPlayer(user_id, operatorId);

        if (!disconnectResult) {
            return res.status(400).json({
                status: false,
                heading: "ERROR",
                message: 'FAILED TO DISCONNECT USER'
            });
        }

        return res.status(200).json({
            status: true,
            message: 'USER DISCONNECTED'
        });

    } catch (error) {
        next(error);
    }
}