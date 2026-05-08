import { createPool, Pool, PoolConnection, RowDataPacket, FieldPacket, ResultSetHeader } from 'mysql2/promise';
import dotenv from 'dotenv';
dotenv.config();

import { createLogger } from './logger';
import { settlement, templates } from '../database/dbTables';

const logger = createLogger('Database');

const dbConfig = {
    host:process.env.DB_HOST,
    user:process.env.DB_USER,
    password:process.env.DB_PASSWORD,
    database:process.env.DB_NAME,
    port: Number(process.env.DB_PORT),
};

const maxRetries: number = Number(process.env.DB_MAX_RETRIES);
const retryInterval: number = Number(process.env.DB_RETRY_INTERVAL);

let pool: Pool | undefined;

const createDatabasePool = async (config: typeof dbConfig): Promise<void> => {
    let attempts = 0;
    while (attempts < maxRetries) {
        try {
            pool = createPool(config);
            logger.info('DATABASE POOLS CREATED AND EXPORTED');
            return;
        } catch (err: any) {
            attempts += 1;
            logger.error(`DATABASE CONNECTION FAILED. Retry ${attempts}/${maxRetries}. Error: ${err.message}`);
            if (attempts >= maxRetries) {
                logger.error('Maximum retries reached. Could not connect to the database.');
                process.exit(1);
            }
            await new Promise((res) => setTimeout(res, retryInterval));
        }
    }
};


export const read = async <T extends RowDataPacket[] = RowDataPacket[]>(
    query: string,
    params: any[] = []
): Promise<T> => {
    console.log('Reading from Db');
    if (!pool) throw new Error('Database pool is not initialized');

    const connection: PoolConnection = await pool.getConnection();
    try {
        const [results]: [T, FieldPacket[]] = await connection.query(query, params);
        // console.log(results);
        return results;
    } finally {
        connection.release();
    }
};


export const write = async (
    query: string,
    params: any[] = []
): Promise<ResultSetHeader> => {
    if (!pool) throw new Error('Database pool is not initialized');
    const connection: PoolConnection = await pool.getConnection();
    try {
        const [results]: [ResultSetHeader, FieldPacket[]] = await connection.execute(query, params);
        return results;
    } finally {
        connection.release();
    }
};

export const createTables = async () => {
    try {
        if (!pool) throw new Error('Database pool is not initialized');
        const connection: PoolConnection = await pool.getConnection();
        await Promise.allSettled([ connection.execute(settlement), connection.execute(templates)]);
        // const [rows] = await read('SELECT COUNT(*) as count FROM game_templates');
        // if (rows.count === 0) {
        //     await write(game_template_query);
        //     logger.info(`Game templates inserted successfully`);
        // }
        logger.info(`Tables creation queries executed`)
    } catch (error) {
        console.error("Error creating tables", error);
    }
};

export const checkDatabaseConnection = async (): Promise<void> => {
    if (!pool) {
        await createDatabasePool(dbConfig);
    }
    logger.info('DATABASE CONNECTION CHECK PASSED');
};