export type OrderStatus = "PENDING" | "CONFIRMED" | "PREPARING" | "READY" | "COMPLETED" | "CANCELLED";
export declare const updateOrderStatusService: (orderId: string, newStatus: OrderStatus) => Promise<{
    items: {
        itemId: string;
        name: string;
        price: number;
        quantity: number;
        id: string;
        createdAt: Date;
        orderId: string;
    }[];
} & {
    status: import("../../generated/prisma/enums.js").OrderStatus;
    id: string;
    userId: number;
    totalAmount: number;
    createdAt: Date;
    updatedAt: Date;
}>;
//# sourceMappingURL=updateOrderStatus.service.d.ts.map