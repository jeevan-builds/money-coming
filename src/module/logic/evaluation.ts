import { ReelSymbol } from "../interfaces";

export const evaluatePayline = (paylineRow: ReelSymbol[]) => {
    let rowLen = paylineRow.length;

    let amount = "";
    let winIndices: number[] = [];

    for (let i = 0; i < rowLen; i++) {
        const value = paylineRow[i];

        if (value === ' ') continue;

        if (amount === "" && (value === '0' || value === '00')) continue;

        amount += paylineRow[i];
        winIndices.push(i)
    } 

    const payout = Number(amount);
    return { payout, winIndices };
}