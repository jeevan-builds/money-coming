import { respinReels } from "../components/respinReel";
import { BetAmount, ReelSymbol } from "../interfaces";
import { BaseSymbolInd, BaseSymbolToIndex } from "../interfaces/symbolsMap";
import { respinRowBuilder } from "../providers/respinRow";
import { evaluatePayline } from "../logic/evaluation";

export const respin = (bet: BetAmount) => {
    const reels = respinReels[bet];
    const centerRow = respinRowBuilder(bet, reels);

    const { payout, winIndices } = evaluatePayline(centerRow);

    const mappedRow: BaseSymbolInd[] = [];

    for (let i = 0; i < centerRow.length; i++) {
        const symIndx: BaseSymbolInd = BaseSymbolToIndex[centerRow[i]!]
        mappedRow.push(symIndx);
    }

    return { 
        respinGrid: mappedRow, 
        respinWinIndices: winIndices, 
        respinWin: payout 
    }
}