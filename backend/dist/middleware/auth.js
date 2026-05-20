"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireRole = exports.requireAuth = void 0;
const jwt_1 = require("../utils/jwt");
const errors_1 = require("../utils/errors");
const requireAuth = (req, _res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            throw new errors_1.UnauthorizedError('Access token is missing or invalid');
        }
        const token = authHeader.split(' ')[1];
        if (!token) {
            throw new errors_1.UnauthorizedError('Access token is empty');
        }
        const payload = (0, jwt_1.verifyToken)(token);
        req.user = payload;
        next();
    }
    catch (error) {
        next(new errors_1.UnauthorizedError('Session expired or invalid token'));
    }
};
exports.requireAuth = requireAuth;
const requireRole = (allowedRoles) => {
    return (req, _res, next) => {
        if (!req.user) {
            throw new errors_1.UnauthorizedError('Authentication is required');
        }
        if (!allowedRoles.includes(req.user.role)) {
            throw new errors_1.ForbiddenError('You do not have permission to perform this action');
        }
        next();
    };
};
exports.requireRole = requireRole;
