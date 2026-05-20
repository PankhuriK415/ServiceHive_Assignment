"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const logger_1 = __importDefault(require("./middleware/logger"));
const errorHandler_1 = __importDefault(require("./middleware/errorHandler"));
const auth_routes_1 = __importDefault(require("./features/auth/routes/auth.routes"));
const leads_routes_1 = __importDefault(require("./features/leads/routes/leads.routes"));
const errors_1 = require("./utils/errors");
// Load environmental variables
dotenv_1.default.config();
const app = (0, express_1.default)();
// Global Middlewares
app.use((0, cors_1.default)({
    origin: '*', // In production, restrict to frontend URL
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(express_1.default.json());
app.use(logger_1.default);
// Health check API
app.get('/health', (_req, res) => {
    res.status(200).json({
        success: true,
        status: 'healthy',
        timestamp: new Date().toISOString(),
    });
});
// Mounted Feature Routes
app.use('/api/auth', auth_routes_1.default);
app.use('/api/leads', leads_routes_1.default);
// Match-all non-existent API routes
app.use('*', (_req, _res, next) => {
    next(new errors_1.NotFoundError('The requested endpoint was not found'));
});
// Centralized Global Error Middleware
app.use(errorHandler_1.default);
exports.default = app;
