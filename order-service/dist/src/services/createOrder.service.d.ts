export interface OrderItemInput {
    itemId: string;
    name: string;
    price: number;
    quantity: number;
}
export declare const createOrderService: (userId: number, cartItems: OrderItemInput[]) => Promise<{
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
//# sourceMappingURL=createOrder.service.d.ts.map