import { BetAmount, BonusSymbol, ReelSymbol } from "../interfaces";

export const randomSymbols: ReelSymbol[] = [
    '0', '00', '1', '0', '5', '00', '0', '10',
    '5', '1', '00', '0', '5', '0', '1', '00',
    '10', '5', '0', '00', '1', '5', '0', '10',
    '00', '1', '5', '0', '00', '5', '1', '0',
    '10', '00', '5', '1', '0', '00', '10', '5',
    '1', '0', '5', '00', '1', '10', '0', '5',
    '00', '1', '5', '10', '00', '0', '1', '5',
    '0', '00', '10', '1', '5', '00', '0', '1',
    '5', '10', '5', '1', '00', '10', '5', '1',
    '00', '5', '10', '1', '5', '00', '10', '5',
    '00', '00', '5', '10', '1', '00', '5', '10',
    '1', '00', '5', '1', '10', '00', '5', '1',
];

export const randomBonusSymbols: Record<BetAmount, BonusSymbol[]> = {
     1: [
        '2x', '5x', 'Respin',
        '2x', 'Respin', '5x',
        '2x', '2x', '5x',
        'Respin', '2x', '5x',
        'Respin', '2x', '5x',
    ],

    5: [
        '2x', '5x', 'Scatter', 'Respin',
        '2x', 'Scatter', '5x',
        'Respin', '2x', '5x',
        'Scatter', '2x', 'Respin',
        '5x', 'Scatter', '2x',
        '5x', 'Respin', 'Scatter',
        '2x', '5x',
    ],

    10: [
        '2x', '5x', '10x', 'Scatter', 'Respin',
        '10x', '2x', 'Scatter',
        '5x', 'Respin', '2x',
        '10x', '5x', 'Scatter',
        'Respin', '2x', '5x',
        '10x', 'Scatter', '2x',
        '5x', 'Respin', '10x',
        'Scatter', '5x',
    ],

    50: [
        '2x', '5x', '10x', 'SuperScatter', 'Respin',
        '10x', '5x', 'SuperScatter',
        '2x', 'Respin', '10x',
        '5x', 'SuperScatter', '2x',
        'Respin', '10x', '5x',
        'SuperScatter', '2x', '10x',
        '5x', 'Respin', 'SuperScatter',
        '10x', '5x', '2x',
    ],

    100: [
        '2x', '5x', '10x', 'SuperScatter', 'Respin',
        '10x', 'SuperScatter', '5x',
        '2x', 'Respin', '10x',
        '5x', 'SuperScatter', '2x',
        '10x', 'Respin', '5x',
        'SuperScatter', '10x', '2x',
        '5x', 'Respin', 'SuperScatter',
        '10x', '5x', '2x',
        'SuperScatter', '10x', '5x',
        'Respin', '2x', '10x',
    ],
}