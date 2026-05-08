import { specialWinHandler } from "../controller/specialWin";
import { BetAmount, BonusSymbol } from "../interfaces";
import { specialReelBuilder } from "../layout/bonusSpecial";

export const bonusHandler = (bet: BetAmount, baseWin: number) => {
    const specialReel = specialReelBuilder(bet);

    const specialPrize: BonusSymbol = specialReel.specialPrize!;

    const finalResult = specialWinHandler(bet, specialPrize, baseWin);

    return {
        specialReel: specialReel,
        finalResult
    }
}