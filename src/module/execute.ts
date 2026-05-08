import { baseSpinHandler } from "./handler/baseSpin";
import { bonusHandler } from "./handler/bonushandler";
import { BetAmount } from "./interfaces";

export const spinController = (bet: BetAmount) => {
    const mainSpinResult = baseSpinHandler(bet);

    const baseWin = mainSpinResult.baseWin;
    const bounsResult = bonusHandler(bet, baseWin);
    
    return {
        main: mainSpinResult,
        bonus: {
            specialReel: bounsResult.specialReel,
        },
        finalResult: bounsResult.finalResult
    };
}
// let bet: BetAmount[] =[1, 5, 10, 50, 100];
// let s = spinController(100);
// console.log(s);
// console.log(s.main.reelWindow);
// console.log(s.bonus.specialReel.specialPrize);
// console.log(s.bonus.specialReel.specialWindow);
