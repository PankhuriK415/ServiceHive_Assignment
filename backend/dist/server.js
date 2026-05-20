"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("./app"));
const db_1 = require("./config/db");
const PORT = process.env.PORT || 5000;
const startServer = async () => {
    try {
        // 1. Establish database connection
        await (0, db_1.connectDatabase)();
        // 2. Boot HTTP server
        app_1.default.listen(PORT, () => {
            console.log(`=================================`);
            console.log(`Smart Leads Backend Server Booted`);
            console.log(`Port: ${PORT}`);
            console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
            console.log(`Health Check: http://localhost:${PORT}/health`);
            console.log(`=================================`);
        });
    }
    catch (error) {
        console.error('Fatal error during server startup sequence:', error);
        process.exit(1);
    }
};
startServer();
