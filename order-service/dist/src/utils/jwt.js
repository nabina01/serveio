import jwt from "jsonwebtoken";
const ACCESS_SECRET = process.env.JWT_ACCESS_SECRET;
export var UserRole;
(function (UserRole) {
    UserRole["USER"] = "USER";
    UserRole["ADMIN"] = "ADMIN";
    UserRole["OWNER"] = "OWNER";
})(UserRole || (UserRole = {}));
export const verifyAccessToken = (token) => {
    try {
        return jwt.verify(token, ACCESS_SECRET);
    }
    catch (error) {
        throw new Error("INVALID_TOKEN");
    }
};
//# sourceMappingURL=jwt.js.map