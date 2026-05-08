import { randomInt } from 'node:crypto';
import { BetAmount, Reels, ReelSymbol } from '../interfaces';

export function respinRowBuilder(bet: BetAmount, reels: Reels) {
    const { reel1, reel2, reel3 } = reels;

    let respinRow: ReelSymbol[] = [];
    if (bet === 1) {
        respinRow = [
            reel1[randomInt(reel1.length)]!,
            reel2[randomInt(reel2.length)]!,
        ];
    } else {
        respinRow = [
            reel1[randomInt(reel1.length)]!,
            reel2[randomInt(reel2.length)]!,
            reel3[randomInt(reel3.length)]!,
        ];
    }

    return respinRow;
}