import Redis from 'ioredis';
import type { RedisOptions, Redis as RedisClient } from 'ioredis';

import { config } from "dotenv";
import { createLogger } from "./logger";

config();

const logger = createLogger('Redis');

const REDIS_HOST = process.env.REDIS_HOST || '127.0.0.1';
const REDIS_PORT = Number(process.env.REDIS_PORT) || 6379;

const MAX_RETRIES = Number(process.env.REDIS_MAX_RETRIES) || 5;
const RETRY_INTERVAL = Number(process.env.REDIS_RETRY_INTERVAL) || 2000;

const redisConfig: RedisOptions = {
    host: REDIS_HOST,
    port: REDIS_PORT,
    password: process.env.REDIS_PASSWORD || undefined,
    username: process.env.REDIS_USERNAME || undefined,
    db: Number(process.env.REDIS_DB) || 0,
};

const maxRetries: number = Number(MAX_RETRIES);
const retryInterval: number = Number(RETRY_INTERVAL);

let redisClient: RedisClient | null = null;

const createRedisClient = (): RedisClient => {
    const client = new Redis(redisConfig);

    client.on('error', (err: Error) => {
        logger.error(`REDIS ERROR: ${err.message}`);
    });

    client.on('connect', () => {
        logger.info(`REDIS CONNECTION ESTABLISHED`);
    });

    client.on('close', () => {
        logger.info(`REDIS CONNECTION CLOSED`);
    });

    return client;
};

export const initializeRedis = async (): Promise<RedisClient> => {
    let retries = 0;
    while (retries < maxRetries) {
        try {
            redisClient = createRedisClient();

            await redisClient.set('test', 'test');
            await redisClient.del('test');

            logger.info(`REDIS CONNECTION SUCCESSFUL`);

            return redisClient;
        } catch (err: any) {
            retries += 1;
            logger.error(`REDIS CONNECTION FAILED. Retry ${retries + 1}/${maxRetries}. Error: ${err.message}`);
            if (retries >= maxRetries) {
                logger.error('Maximum retries reached. Could not connect to Redis.');
                process.exit(1);
            }
            await new Promise(res => setTimeout(res, retryInterval));
        }
    }

    throw new Error('Unable to initialize Redis');
};

export const setCache = async (key: string, value: string, expiration: number = 3600 * 16): Promise<void> => {
    if (!redisClient) redisClient = await initializeRedis();

    try {
        await redisClient.set(key, value, 'EX', expiration);
    } catch (error: any) {
        logger.error('Failed to set cache:', error.message);
    }
};

export const getCache = async (key: string): Promise<string | null> => {
    if (!redisClient) redisClient = await initializeRedis();

    try {
        const value = await redisClient.get(key);
        if (value) {
            return value;
        } else {
            logger.info(`Cache not found: ${key}`);
            return null;
        }
    } catch (error: any) {
        logger.error('Failed to get cache:', error.message);
        return null;
    }
};

export const deleteCache = async (key: string): Promise<void> => {
    if (!redisClient) redisClient = await initializeRedis();
    try {
        await redisClient.del(key);
    } catch (error: any) {
        logger.error('Failed to delete cache:', error.message);
    }
};

export const incrementCache = async (key: string, amount: number = 1): Promise<number | null> => {
    if (!redisClient) redisClient = await initializeRedis();
    try {
        return await redisClient.incrby(key, amount);
    } catch (error: any) {
        logger.error('Failed to increment cache:', error.message);
        return null;
    }
};

export const setHashField = async (hash: string, field: string, value: string): Promise<void> => {
    if (!redisClient) redisClient = await initializeRedis();
    try {
        await redisClient.hset(hash, field, value);
    } catch (error: any) {
        logger.error('Failed to set hash field:', error.message);
    }
};

export const getHashField = async (hash: string, field: string): Promise<string | null> => {
    if (!redisClient) redisClient = await initializeRedis();
    try {
        const value = await redisClient.hget(hash, field);
        return value ?? null;
    } catch (error: any) {
        logger.error('Failed to get hash field:', error.message);
        return null;
    }
};

export const refreshTTL = async (key: string, expiration: number): Promise<void> => {
    if (!redisClient) redisClient = await initializeRedis();
    try {
        const exists = await redisClient.exists(key);

        if (exists) {
            await redisClient.expire(key, expiration);
        } else {
            logger.info(`Cannot refresh TTL. Key does not exist: ${key}`);
        }
    } catch (error: any) {
        logger.error('Failed to refresh TTL:', error.message);
    }
};