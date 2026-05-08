export const settlement = `create table if not exists settlement (
    settlement_id int primary key auto_increment,
    round_id varchar(255) not null,
    user_id varchar(255) not null, 
    operator_id varchar(255) not null, 
    bet_amount decimal(10, 2) not null default 0.00,
    spin_result json not null,
    special_prize varchar(255) not null,
    final_result json not null,
    reelWindow json not null,
    base_win_amount decimal(10, 2) default 0.00,
    special_win_amount decimal(10, 2) default 0.00,
    total_win_amount decimal(10, 2) default 0.00,
    created_at timestamp null default current_timestamp,
    INDEX idx_user_operator_id (user_id, operator_id),
    INDEX idx_user_operator_round_id (user_id, operator_id, round_id)
);`

export const templates = `CREATE TABLE IF NOT EXISTS game_templates (
   id int primary key auto_increment,
   data TEXT NOT NULL,
   is_active tinyint NOT NULL DEFAULT '1',
   created_at timestamp DEFAULT CURRENT_TIMESTAMP,
   updated_at timestamp DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
 );`