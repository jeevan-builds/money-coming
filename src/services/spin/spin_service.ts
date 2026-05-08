import { BetAmount, DbReelWindow } from "../../module/interfaces";
import { createLogger } from "../../utilities/logger";
import { deleteCache, getCache, setCache } from "../../utilities/redis_connection";
import { updateBalanceFromAccount } from "../account/webhook";
import { validateAndDebit } from "./bet_service";
import { addSettlement } from "./settlement";

import { spinController } from "../../module/execute";

const logger = createLogger("Credits", "jsonl");

export const executeSpin = async (
    userId: string,
    operatorId: string,
    sessionId: string,
    betAmount: BetAmount,
) => {
    const lockKey = `spin_lock:${operatorId}:${userId}`; // session

    let isDebit = false
    let isWin = false
    let isCredit = false
    let betResult: any

    try {
        const [existingLock, activeSession] = await Promise.all([
            getCache(lockKey),
            getCache(`active_session:${operatorId}:${userId}`)
        ]);
        console.log(activeSession, sessionId)
        if (!activeSession || activeSession !== sessionId) {
            return {
                status: false,
                heading: "DUPLICATE SESSION",
                message: "User Already Connected to Another Resource"
            };
        }

        if (existingLock) {
            return {
                status: false,
                heading: "ERROR",
                message: "ANOTHER SPIN IN PROGRESS"
            };
        }

        await setCache(lockKey, "1");

        betResult = await validateAndDebit(userId, operatorId, betAmount);

        if (!betResult.status) {
            return {
                status: false,
                heading: betResult.heading || "ERROR",
                message: betResult.message || "BET_FAILED"
            };
        }
        isDebit = true

        const { main, bonus, finalResult } = spinController(betAmount);

        const finalWin = finalResult.finalWin;

        if (finalWin > 0) {
            isWin = true;

            setTimeout(async () => {
                const webhookData = await updateBalanceFromAccount(
                    {
                        user_id: userId,
                        winning_amount: finalWin,
                        id: betResult.roundId!,
                        game_id: betResult.game_id,
                        txn_id: betResult.txn_id,
                        ip: betResult.ip
                    },
                    'CREDIT',
                    { game_id: betResult.game_id, operatorId, token: betResult.token }
                );

                if (!webhookData.status) console.error('Credit Txn Failed');

                isCredit = true;

                const cachedPlayerDetails = await getCache(`${operatorId}:${betResult.user_id}`);

                if (cachedPlayerDetails) {
                    const parsedPlayerDetails = JSON.parse(cachedPlayerDetails);

                    parsedPlayerDetails.balance = Number(Number(parsedPlayerDetails.balance) + Number(finalWin)).toFixed(2);
                    logger.info(`Player won the round: ${JSON.stringify(parsedPlayerDetails)}, roundId: ${betResult.roundId}, winAmount: ${finalWin}`);
                    await setCache(`${operatorId}:${betResult.user_id}`, JSON.stringify(parsedPlayerDetails));
                }
            }, 1000);
        }
        logger.info(`Player lost the round: userId:${userId}, operatorId:${operatorId}, roundId: ${betResult.roundId}, txnId: ${betResult.txn_id} betAmount: ${betAmount}`);

        const dbSpinResult = {
            baseWin: main.baseWin,
            specialPrize: finalResult.specialPrize
        };

        let specialWin = 0;
        let dbFinalResult;
        
        let reelWindow: DbReelWindow = {
            mainWindow: main.reelWindow,
        };

        if (finalResult.specialCategory === 'Multiplier') {
            specialWin = finalResult.finalWin;
            dbFinalResult = {
                baseWin: main.baseWin,
                specialPrize: finalResult.specialPrize,
                totalWin: finalResult.finalWin,
            }

        } else if (finalResult.specialCategory === 'Scatter') {
            specialWin = finalResult.scatterResult.scatterWin!;
            dbFinalResult = {
                baseWin: main.baseWin,
                specialPrize: finalResult.specialPrize,
                scatterWin: specialWin,
                totalWin: finalResult.finalWin,
            }
        } else if (finalResult.specialCategory === 'Respin') {
            specialWin = finalResult.respinResult.respinWin!;
            dbFinalResult = {
                baseWin: main.baseWin,
                specialPrize: finalResult.specialPrize,
                respinWin: specialWin,
                totalWin: finalResult.finalWin,
            }
            reelWindow = {
                mainWindow: main.reelWindow,
                respinWindow: finalResult.respinResult.respinReelWindow,
            }
        } else {
            dbFinalResult = dbSpinResult;
        }

        const settlement = {
            round_id: betResult.roundId,
            user_id: userId,
            operator_id: operatorId,
            bet_amount: betAmount,
            spin_result: dbSpinResult,
            special_prize: finalResult.specialPrize,
            final_result: dbFinalResult,
            reelWindow,
            base_win_amount: main.baseWin,
            special_win_amount: specialWin,
            total_win_amount: finalResult.finalWin
        };

        addSettlement(settlement).catch(err => logger.error(`Settlement failed for player ${userId} for round ${betResult.roundId}: ${err}`));

        return {
            status: true,
            userId,
            operatorId,
            betAmount: Number(betAmount).toFixed(2),
            debit_balance: (betResult.balance).toFixed(2),
            credit_balance: finalWin > 0 ? (Number(betResult.balance) + Number(finalWin)).toFixed(2) : 0,
            main,
            bonus,
            finalResult,
            totalWinAmount: finalWin
        };

    } catch (error: any) {
        console.error();
        if (isDebit && isWin && !isCredit) {
            setTimeout(async () => {
                await updateBalanceFromAccount(
                    {
                        user_id: userId,
                        winning_amount: betAmount,
                        id: betResult.roundId!,
                        game_id: betResult.game_id,
                        txn_id: betResult.txn_id,
                        ip: betResult.ip
                    },
                    "CREDIT",
                    { game_id: betResult.game_id, operatorId, token: betResult.token }
                );

                const cachedPlayerDetails = await getCache(`${operatorId}:${betResult.user_id}`);

                if (cachedPlayerDetails) {
                    const parsedPlayerDetails = JSON.parse(cachedPlayerDetails);
                    parsedPlayerDetails.balance = Number(Number(parsedPlayerDetails.balance) + Number(betAmount)).toFixed(2);
                    await setCache(`${operatorId}:${betResult.user_id}`, JSON.stringify(parsedPlayerDetails));
                }
            }, 1200)

            logger.info(`Rollback executed: betAmount:${betAmount},roundId:${betResult.roundId}, userId:${userId}, isCredit:${isCredit}, isDebit:${isDebit}, isWin:${isWin}`)
        } else {
            logger.info(`Rollback skipped: betAmount:${betAmount}, roundId:${betResult.roundId}, userId:${userId}, isCredit:${isCredit}, isDebit:${isDebit}, isWin:${isWin}`)
        }

        return {
            status: false,
            message: error?.message || "SPIN_FAILED"
        }
    } finally {
        await deleteCache(lockKey);
    }
};