import { randomInt } from "node:crypto";
import { specialReelsRTPtuned } from "../components/specialReel";
import { BetAmount, BonusSymbol } from "../interfaces";
import { randomBonusSymbols } from "../components/refillReels";
import { BonusSymbolToIndex } from "../interfaces/symbolsMap";

export const specialReelBuilder = (bet: BetAmount) => {
    const specialReel = specialReelsRTPtuned[bet];

    const specialPrize = specialReel[randomInt(specialReel.length)];

    let reel4 = [];

    const empty: BonusSymbol = ' ';

    if (specialPrize === empty) {
        const randomSymbols = randomBonusSymbols[bet];
        const sym1 = randomSymbols[randomInt(randomSymbols.length)];
        const sym3 = randomSymbols[randomInt(randomSymbols.length)];
        reel4 = [BonusSymbolToIndex[sym1!], BonusSymbolToIndex[empty], BonusSymbolToIndex[sym3!]];
    } else {
        reel4 = [BonusSymbolToIndex[empty], BonusSymbolToIndex[specialPrize!], BonusSymbolToIndex[empty]];
    }

    return {
        reels: 1,
        rows: 3,
        specialWindow: reel4,
        specialPrize,
    }
}