import { randomInt } from 'node:crypto';
import { BetAmount, Reels, ReelSymbol } from '../interfaces';

export function mainRowBuilder(bet: BetAmount, reels: Reels) {
    const { reel1, reel2, reel3 } = reels;

    let paylineRow: ReelSymbol[] = [];
    if (bet === 1) {
        paylineRow = [
            reel1[randomInt(reel1.length)]!,
            reel2[randomInt(reel2.length)]!,
        ];
    } else {
        paylineRow = [
            reel1[randomInt(reel1.length)]!,
            reel2[randomInt(reel2.length)]!,
            reel3[randomInt(reel3.length)]!,
        ];
    }

    return paylineRow;
}