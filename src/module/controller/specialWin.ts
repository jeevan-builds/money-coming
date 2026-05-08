import { respin } from "../features/respin";
import { scatter } from "../features/scatter";
import { BetAmount, BonusSymbol, SpecialCategory } from "../interfaces";

export const specialWinHandler = (bet: BetAmount, specialPrize: BonusSymbol, baseWin: number) => {
    let finalWin = baseWin;
    let specialCategory: SpecialCategory = 'Nothing';

    if (specialPrize === '2x' || specialPrize === '5x' || specialPrize === '10x') {
        specialCategory = 'Multiplier';

        const multiplier = Number(specialPrize.replace('x', ''));

        finalWin = baseWin * multiplier;
        return {
            specialCategory,
            specialPrize,
            finalWin,
        }
    } else if (specialPrize === 'Scatter' || specialPrize === 'SuperScatter') {
        specialCategory = 'Scatter';
        const scatterResult = scatter(bet);
        finalWin += scatterResult.scatterWin!;

        return {
            specialCategory,
            specialPrize,
            scatterResult: {
                luckyWheelForBet: scatterResult.luckyWheelForBet,
                scatterWinIndex: scatterResult.scatterWinIndex,
                scatterWin: scatterResult.scatterWin,
            },
            finalWin,
        }
    } else if (specialPrize === 'Respin') {
        specialCategory = 'Respin';
        const respinResult = respin(bet);
        finalWin += respinResult.respinWin;

        return {
            specialCategory,
            specialPrize,
            respinResult: {
                reels: 3,
                rows: 1,
                respinReelWindow: respinResult.respinGrid,
                respinWinIndices: respinResult.respinWinIndices,
                respinWin: respinResult.respinWin,
            },
            finalWin,
        }
    }

    return {
        specialCategory,
        specialPrize,
        finalWin
    }
}