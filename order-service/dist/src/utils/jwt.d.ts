export declare enum UserRole {
    USER = "USER",
    ADMIN = "ADMIN",
    OWNER = "OWNER"
}
export interface JWTPayload {
    userId: number;
    role: UserRole | string;
}
export declare const verifyAccessToken: (token: string) => JWTPayload;
//# sourceMappingURL=jwt.d.ts.map