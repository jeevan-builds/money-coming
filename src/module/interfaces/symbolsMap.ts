export type BaseSymbolInd = 0 | 1 | 2 | 3 | 4 | 5;
export type BonusSymbolInd = 6 | 7 | 8 | 9 | 10 | 11 | 12;

export type BaseSymbols = ' ' | '0' | '00' | '1' | '5' | '10';
export type BonusSymbols = ' ' | '2x' | '5x' | '10x' | 'Respin' | 'Scatter' | 'SuperScatter';

export type SymbolToIndMap<T extends string, IDX extends number> = Record<T, IDX>; 
export type IndToSymbolMap<IDX extends number, T extends string> = Record<IDX, T>; 

export const BaseSymbolToIndex: SymbolToIndMap<BaseSymbols, BaseSymbolInd> = {
    ' ': 0,
    '0': 1,
    '00': 2,
    '1': 3,
    '5': 4,
    '10': 5,
};

export const BonusSymbolToIndex: SymbolToIndMap<BonusSymbols, BonusSymbolInd> = {
    ' ': 6,
    '2x': 7,
    '5x': 8,
    '10x': 9,
    'Respin': 10,
    'Scatter': 11,
    'SuperScatter': 12,
}

export const IndexToBaseSymbol: IndToSymbolMap<BaseSymbolInd, BaseSymbols> = {
    0: ' ',
    1: '0',
    2: '00',
    3: '1',
    4: '5',
    5: '10',
}

export const IndexToBonusSymbol: IndToSymbolMap<BonusSymbolInd, BonusSymbols> = {
    6: ' ',
    7: '2x',
    8: '5x',
    9: '10x',
    10: 'Respin',
    11: 'Scatter',
    12: 'SuperScatter',
}