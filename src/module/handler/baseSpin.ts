import { reelsForBet } from "../components/rtpReelss";
import { BetAmount } from "../interfaces";
import { mainRowBuilder } from "../providers/mainRow";
import { matrixBuild } from "../layout/matrixBuilder";
import { evaluatePayline } from "../logic/evaluation";

export const baseSpinHandler = (bet: BetAmount) => {
    const baseReels = reelsForBet[bet];

    const paylineRow = mainRowBuilder(bet, baseReels);

    const { payout, winIndices } = evaluatePayline(paylineRow);
    const reelWindow = matrixBuild(bet, paylineRow);
    const reels = paylineRow.length;
    const rows = reelWindow.length;

    return {
        reels,
        rows,
        reelWindow,
        winIndices,
        baseWin: payout
    }
}