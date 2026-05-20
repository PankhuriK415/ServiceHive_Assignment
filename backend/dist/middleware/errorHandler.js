"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const errors_1 = require("../utils/errors");
const errorHandler = (error, _req, res, _next) => {
    console.error(`[Error] ${error.name}: ${error.message}`);
    if (error.stack) {
        console.error(error.stack);
    }
    // Handle Mongoose duplicate key error
    if (error.code === 11000) {
        const field = Object.keys(error.keyValue)[0];
        res.status(409).json({
            success: false,
            message: `A resource with this ${field} already exists.`,
        });
        return;
    }
    // Handle standard custom application errors
    if (error instanceof errors_1.AppError) {
        res.status(error.statusCode).json({
            success: false,
            message: error.message,
            ...(error.errors ? { errors: error.errors } : {}),
        });
        return;
    }
    // Fallback for unhandled server errors
    res.status(500).json({
        success: false,
        message: process.env.NODE_ENV === 'production'
            ? 'An unexpected internal server error occurred'
            : error.message,
    });
};
exports.errorHandler = errorHandler;
exports.default = exports.errorHandler;
