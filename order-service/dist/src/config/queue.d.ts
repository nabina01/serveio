import { Queue } from "bullmq";
export interface OrderCreatedEvent {
    eventType: "ORDER_CREATED";
    orderId: string;
    userId: number;
    items: Array<{
        id: string;
        itemId: string;
        name: string;
        price: number;
        quantity: number;
    }>;
    totalAmount: number;
}
export interface OrderStatusUpdatedEvent {
    eventType: "ORDER_STATUS_UPDATED";
    orderId: string;
    userId: number;
    status: "PENDING" | "CONFIRMED" | "PREPARING" | "READY" | "COMPLETED" | "CANCELLED";
    previousStatus?: "PENDING" | "CONFIRMED" | "PREPARING" | "READY" | "COMPLETED" | "CANCELLED";
    updatedAt: string;
}
export type OrderEvent = OrderCreatedEvent | OrderStatusUpdatedEvent;
export declare const orderEventsQueue: Queue<OrderEvent, any, string, OrderEvent, any, string>;
export declare const publishOrderCreated: (event: OrderCreatedEvent) => Promise<void>;
export declare const publishOrderStatusUpdated: (event: OrderStatusUpdatedEvent) => Promise<void>;
//# sourceMappingURL=queue.d.ts.map