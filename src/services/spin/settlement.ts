import { write } from "../../utilities/db-connection";

export const addSettlement = async (settlement: any) => {
  try {
    const { round_id, user_id, operator_id, bet_amount, spin_result, special_prize, final_result, reelWindow, base_win_amount, special_win_amount, total_win_amount } = settlement
    const SQL_SETTLEMENT = `
      INSERT INTO settlement (
        round_id,
        user_id,
        operator_id,
        bet_amount,
        spin_result,
        special_prize,
        final_result,
        reelWindow,
        base_win_amount,
        special_win_amount,
        total_win_amount
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    await write(SQL_SETTLEMENT, [
      round_id,
      user_id,
      operator_id,
      bet_amount,
      JSON.stringify(spin_result),
      special_prize,
      JSON.stringify(final_result),
      JSON.stringify(reelWindow),
      base_win_amount,
      special_win_amount,
      total_win_amount
    ]);
  }
  catch (error: any) {
    console.error(`Error in addSettlement: ${error.message}`);
  }

}