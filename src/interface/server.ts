export interface RawUserData {
    user_id: string;
    operatorId: number;
    balance: number;
    currency: string;
    status: string;
};

export interface FinalUserData extends RawUserData {
    id: string;
    game_id: string;
    token: string;
    image?: number;
}
// Logger related
export interface LogEntry {
   time: number;
   level: LogLevel;
   name: string;
   msg: string;
}

export type LogLevel = 'trace' | 'debug' | 'info' | 'warn' | 'error' | 'fatal';


export interface AccountsResult {
    txn_id?: string;
    status: boolean;
    type: WebhookKey
};

export interface BetsData {
    id: string;
    bet_amount?: number | string;
    winning_amount?: number | string;
    game_id: string;
    user_id: string;
    bet_id?: string;
    txn_id?: string;
    ip?: string;
};

export interface PlayerDetails {
    game_id: string;
    operatorId: string;
    token: string
};

export interface WebhookData {
    amount?: string | number | undefined;
    txn_id?: string;
    ip?: string;
    game_id: string;
    user_id: string;
    description?: string;
    bet_id?: string;
    txn_type?: number;
    txn_ref_id?: string;
}

export type WinResult = {
  isMatched:boolean
  payline: number[];
  paylineNumber: number;
  winningIndexes: number[];
  winningSymbols: string[];
  baseMultiplier:number;
  basePayout?: number;
};

export type WebhookKey = 'CREDIT' | 'DEBIT';

export interface GetHistoryParams {
    userId: string;
    operatorId: string;
    page?: number;
    limit?: number;
}

export interface GetDetailsParams {
    userId: string;
    operatorId: string;
    roundId: string;
}