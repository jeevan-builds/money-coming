import { randomInt } from "node:crypto";
import { luckyWheelForBets, luckyWheelRTPtuned } from "../components/luckyWheel";
import { BetAmount } from "../interfaces";

export const scatter = (bet: BetAmount) => {
    const wheel = luckyWheelRTPtuned[bet];

    const scatterWin = wheel[randomInt(wheel.length)];

    const baseLuckyWheel = luckyWheelForBets[bet];
    let scatterWinIndex;

    for (let i = 0; i < baseLuckyWheel.length; i++) {
        if (baseLuckyWheel[i] === scatterWin) {
            scatterWinIndex = i;
            break;
        }
    }

    return {
        luckyWheelForBet: baseLuckyWheel,
        scatterWinIndex,
        scatterWin,
    }
}