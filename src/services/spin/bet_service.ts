import { createLogger } from "../../utilities/logger";
import { getCache, setCache } from "../../utilities/redis_connection";
import { generateUUIDv7, updateBalanceFromAccount } from "../account/webhook";
import { allowedBets } from "../game/game_service";

const logger = createLogger('Debits', 'jsonl');

export const extractUserIp = (req: any): string => {
    const forwarded = req.header['x-forwarded-for'];

    if (forwarded) {
        return forwarded.split(',')[0].trim();
    }

    return (
        req.connection?.remoteAddress ||
        req.socket?.remoteAddress ||
        '0.0.0.0'
    );
};

const validateBets = (betAmount: number, balance: number): { status: boolean; message: string } => {
    const minBetAmount = Number(process.env.MIN_BET_AMOUNT);
    const maxBetAmount = Number(process.env.MAX_BET_AMOUNT);


    if (isNaN(Number(betAmount)) || !allowedBets.includes(betAmount)) {
        console.error('Invalid Bet Amount type or Bet Amount');
        return {
            status: false,
            message: 'INVALID_BET_AMOUNT_TYPE'
        };
    }

    if (betAmount > balance) {
        console.error('Insufficient Balance');
        return {
            status: false,
            message: "INSUFFICIENT_BALANCE"
        };
    }

    if (!allowedBets.includes(betAmount) || betAmount < minBetAmount || betAmount > maxBetAmount) {
        console.error('Invalid Bet Amount');
        return {
            status: false,
            message: "INVALID_BET_AMOUNT"
        };
    }

    return {
        status: true,
        message: "Valid Bet Amount"
    }
}

export const validateAndDebit = async (
    user_id: string,
    operatorId: string,
    betAmount: number
) => {
    try {
        const cachedPlayer = await getCache(`${operatorId}:${user_id}`);

        if (!cachedPlayer) {
            console.error('Player details not found in cache');
            return { status: false, message: 'PLAYER_NOT_FOUND' };
        }

        const playerDetails = JSON.parse(cachedPlayer);

        const isValid = validateBets(betAmount, playerDetails.balance);

        if (!isValid.status) {
            return {
                status: isValid.status,
                message: isValid.message,
            };
        }


        const timeOut = Date.now();
        const BET_TIMEOUT = 300000
        if (playerDetails.timeOut) {
            const timeDiff = timeOut - playerDetails.timeOut;
            if (timeDiff > BET_TIMEOUT) {
                console.error("Bet request timed out");
                await setCache(`${operatorId}:${user_id}`, JSON.stringify({ ...playerDetails, timeOut }));
                return {
                    status: false,
                    heading: "SESSION EXPIRED",
                    message: "Refresh To Continue The Game"
                };
            }
        }

        playerDetails.timeOut = Date.now();
        const roundId = generateUUIDv7();

        const debitRes = await updateBalanceFromAccount(
            {
                id: roundId,
                ip: playerDetails.ip,
                bet_amount: betAmount,
                game_id: playerDetails.game_id,
                user_id: user_id
            },
            "DEBIT",
            { game_id: playerDetails.game_id, operatorId, token: playerDetails.token }
        );

        if (!debitRes.status) {
            return {
                status: false,
                heading: "ERROR",
                message: "Bet Cancelled By Upstream"
            };
        }

        playerDetails.balance -= betAmount;
        logger.info(`Bets Placed Successfully for player : ${JSON.stringify(playerDetails)} with bet amount : ${betAmount}`);
        await setCache(`${operatorId}:${user_id}`, JSON.stringify(playerDetails));

        return {
            status: true,
            roundId,
            user_id,
            game_id: playerDetails.game_id,
            token: playerDetails.token,
            ip: playerDetails.ip,
            balance: playerDetails.balance,
            txn_id: debitRes.txn_id
        };

    } catch (error) {
        console.error('Error in Validate and Debit:', error);
        return { status: false, message: "BET_VALIDATION_FAILED" };
    }
}