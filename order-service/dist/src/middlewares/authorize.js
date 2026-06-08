import { apiError } from "../utils/apiError.js";
export const authorizeRoles = (...allowedRoles) => {
    return (req, res, next) => {
        const userRole = req.user?.role;
        if (!userRole) {
            return res.status(401).json(apiError("User role not found", 401));
        }
        if (!allowedRoles.includes(userRole)) {
            return res
                .status(403)
                .json(apiError(`Only users with roles ${allowedRoles.join(", ")} can perform this action`, 403));
        }
        next();
    };
};
//# sourceMappingURL=authorize.js.map