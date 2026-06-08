import { Queue } from "bullmq";
const REDIS_HOST = process.env.REDIS_HOST || "localhost";
const REDIS_PORT = parseInt(process.env.REDIS_PORT || "6379");
const redisConnection = {
    host: REDIS_HOST,
    port: REDIS_PORT,
};
export const orderEventsQueue = new Queue("order-events", {
    connection: redisConnection,
});
export const publishOrderCreated = async (event) => {
    await orderEventsQueue.add(event.eventType, event, {
        attempts: 3,
        backoff: {
            type: "exponential",
            delay: 2000,
        },
    });
};
export const publishOrderStatusUpdated = async (event) => {
    await orderEventsQueue.add(event.eventType, event, {
        attempts: 3,
        backoff: {
            type: "exponential",
            delay: 2000,
        },
    });
};
//# sourceMappingURL=queue.js.map