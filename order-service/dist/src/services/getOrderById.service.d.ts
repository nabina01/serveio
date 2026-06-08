export declare const getOrderByIdService: (userId: number, orderId: string) => Promise<{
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
//# sourceMappingURL=getOrderById.service.d.ts.map