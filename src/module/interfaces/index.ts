import { BaseSymbolInd } from "./symbolsMap";

export type BetAmount = 1 | 5 | 10 | 50 | 100;

export type ReelSymbol = ' ' | '0' | '00' | '1' | '5' | '10';

export type BonusSymbol = ' ' | '2x' | '5x' | '10x' | 'Respin' | 'Scatter' | 'SuperScatter';

export interface Reels {
    reel1: ReelSymbol[],
    reel2: ReelSymbol[],
    reel3: ReelSymbol[],
}

export type ReelsForBet = Record<BetAmount, Reels>

export type ReelGrid = [
    BaseSymbolInd[],
    BaseSymbolInd[],
    BaseSymbolInd[],
]

export type SpecialReelsForBet = Record<BetAmount, BonusSymbol[]>;

export type SpecialCategory = 'Nothing' | 'Multiplier' | 'Respin' | 'Scatter';

export interface DbReelWindow {
    mainWindow: ReelGrid,
    respinWindow?: BaseSymbolInd[],
}