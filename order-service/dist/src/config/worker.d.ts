import { Worker } from "bullmq";
import { type OrderEvent } from "./queue.js";
/**
 * Order Events Worker
 *
 * This worker processes ORDER_CREATED and ORDER_STATUS_UPDATED events published to the order-events queue.
 * It serves as an example of how to consume events from BullMQ.
 *
 * In a real application, this would:
 * - Send notifications to users
 * - Update inventory in restaurant-service
 * - Send order to kitchen display system
 * - Trigger payment processing
 * - Update order status
 */
export declare const createOrderEventsWorker: () => Worker<OrderEvent, any, string>;
//# sourceMappingURL=worker.d.ts.map