import { applicationError } from "./errorHandling.middleware.js";

export const adminOnly = (req, res, next) => {

    if (req.type != "admin") {
        return next(new applicationError("Forbidden: Only admins can perform this action", 403));
    }
    next();
};