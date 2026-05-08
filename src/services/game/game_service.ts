import { Request, Response } from "express";
import { specialReelForBets } from "../../module/components/specialReel";
import { BetAmount } from "../../module/interfaces";
import { luckyWheelForBets } from "../../module/components/luckyWheel";

const reelMatrixForBet = {
    1: [
        ['1', '0', '5'],
        ['0', ' ', '0'],
        ['5', '0', '1']
    ],
    5: [
        ['5', '5', '1'],
        [' ', '0', ' '],
        ['0', '5', '0']
    ],
    10: [
        ['10', '1', '5'],
        ['00', ' ', ' '],
        ['1', '5', '10']
    ],
    50: [
        ['50', '10', '5'],
        [' ', ' ', ' '],
        ['5', '10', '50']
    ],
    100: [
        ['100', '50', '10'],
        ['00', '00', '00'],
        ['10', '50', '100']
    ]
};

export const updateGameInfo = (req: Request, res: Response) => {
    const bet = Number(req.query.bet);

    if (!allowedBets.includes(Number(bet))) {
        return res.status(200).json({
            status: false,
            message: "No Game Config present for the bet. Invalid Bet Amount"
        });
    }

    const betAmount = bet as BetAmount;
    // console.log(betAmount);

    return res.status(200).json({
        betValue: betAmount,
        reelMatrix: reelMatrixForBet[betAmount],
        specialReel: specialReelForBets[betAmount],
        luckyWheel: luckyWheelForBets[betAmount]
    });
};

export const getGameInfo = ({
    // betValue: 10,
    // reelMatrix: reelMatrixForBet[10],
    // reelWindow: {
    //     reels: 3,
    //     rows: 3,
    // },
    gameStages: [ 'main', 'bonus' ],
    main: {
        reelWindow: {
            reels: 3,
            rows: 3,
        },
    },
    bonus: {
        reelWindow: {
            reels: 1,
            rows: 3
        },
    },
    betting_amount: [1, 5, 10, 50, 100],
    
    volatility: [1, 3],

    luckyWheel: luckyWheelForBets,
});

export const allowedBets = [1, 5, 10, 50, 100];
