import express, { NextFunction, Request, Response } from 'express';
import cors from 'cors';
import { config } from 'dotenv';

import playerRoutes from './routes/player_routes';
import spinRoutes from './routes/spin_routes';
import transactionRoutes from './routes/transaction_routes';
import { checkDatabaseConnection, createTables } from './utilities/db-connection';
import { initializeRedis } from './utilities/redis_connection';
import { initQueue } from './utilities/amqp';

config();

const startServer = async () => {
    const app = express();
    app.use(cors());
    app.use(express.json());

    await Promise.all([checkDatabaseConnection(), initializeRedis(), initQueue(), createTables()]);

    app.get("/", (_req: Request, res: Response) => {
        res.status(200).json({ status: 'OK', message: 'Money Coming Sever' });
    });

    app.use("/api/player", playerRoutes);
    app.use("/api/game", spinRoutes);
    app.use("/api/transaction", transactionRoutes);

    app.use(
        (err: Error, _req: Request, res: Response, _next: NextFunction) => {
            console.error(err.message);
            res.status(500).json({
                status: false,
                error: err.message
            });
        }
    );

    const PORT = process.env.PORT || 3000;
    const server = app.listen(PORT, () => {
        console.log(`Slot Game Server running on port ${PORT}`);
    });

    const gracefulShutdown = () => {
        console.log('Initiating graceful shutdown...');
        server.close(() => {
            console.log('HTTP server closed.');

            process.exit(0);
        });
    }

    process.on('SIGTERM', () => {
        console.log('SIGTERM signal received: Closing HTTP server');
        gracefulShutdown();
    });   // SIGTERM is throwm when kubernetes stop the pods

    process.on('SIGINT', () => {
        console.log('SIGINT signal received: Closing HTTP server');
        gracefulShutdown(); // SIGINT is throwm when we stop the server using ctrl + c
    });

}

startServer();