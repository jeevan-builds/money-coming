import { deleteCache } from "../../utilities/redis_connection";

export const disconnectPlayer = async (userId: string, operatorId: string) => {
    try {
        await deleteCache(`active_sessions:${operatorId}:${userId}`);
        await deleteCache(`${operatorId}:${userId}`);
        await deleteCache(`spin_lock:${operatorId}:${userId}`);
        return true;
    } catch (error) {
        console.error(`Error disconnecting player ${userId}: ${error}`);
        return false;
    }
}