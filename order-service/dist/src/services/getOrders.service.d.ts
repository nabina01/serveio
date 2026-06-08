export declare const getOrdersService: (userId?: number) => Promise<{
    status: import("../../generated/prisma/enums.js").OrderStatus;
    id: string;
    userId: number;
    totalAmount: number;
    createdAt: Date;
    updatedAt: Date;
}[]>;
//# sourceMappingURL=getOrders.service.d.ts.map