import { randomInt } from "node:crypto";
import { randomSymbols } from "../components/refillReels";
import { BetAmount, ReelGrid, ReelSymbol } from "../interfaces";
import { BaseSymbolInd, BaseSymbolToIndex } from "../interfaces/symbolsMap";

export function matrixBuild(bet: BetAmount, paylineRow: ReelSymbol[]): ReelGrid {
    let needSymbols: number[] = [];
    let empty: ReelSymbol = ' ';
    let rowlen = paylineRow.length;

    for (let i = 0; i < rowlen; i++) {
        if (paylineRow[i] === empty) {
            needSymbols.push(i);
        }
    }
    const noOfRows = 3;

    const grid: ReelGrid = [[],[],[]];
    
    for(let i = 0; i < noOfRows; i++) {
        if (i === 1) {
            let centerRow: BaseSymbolInd[] = [];
            for (let k = 0; k < rowlen; k++) {
                let sym = paylineRow[k];
                centerRow[k] = BaseSymbolToIndex[sym!]
            }
            grid[i] = centerRow;
            continue;
        } 

        const row: BaseSymbolInd[] = [];
        for (let j = 0; j < rowlen; j++) {
            if (needSymbols.includes(j)) {
                let sym: ReelSymbol = randomSymbols[randomInt(randomSymbols.length)]!;
                row.push(BaseSymbolToIndex[sym])
            } else {
                row.push(BaseSymbolToIndex[' ']);
            }
        }
        grid[i] = row
    }
    // for (let i = 0; i < 3; i++) {
    //     console.log(grid[i]);
    // }
    return grid;
}