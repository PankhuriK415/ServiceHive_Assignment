import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import loggerMiddleware from './middleware/logger';
import errorHandler from './middleware/errorHandler';
import authRouter from './features/auth/routes/auth.routes';
import leadsRouter from './features/leads/routes/leads.routes';
import { NotFoundError } from './utils/errors';

// Load environmental variables
dotenv.config();

const app = express();

// Global Middlewares
app.use(cors({
  origin: '*', // In production, restrict to frontend URL
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(express.json());
app.use(loggerMiddleware);

// Health check API
app.get('/health', (_req, res) => {
  res.status(200).json({
    success: true,
    status: 'healthy',
    timestamp: new Date().toISOString(),
  });
});

// Mounted Feature Routes
app.use('/api/auth', authRouter);
app.use('/api/leads', leadsRouter);

// Match-all non-existent API routes
app.use('*', (_req, _res, next) => {
  next(new NotFoundError('The requested endpoint was not found'));
});

// Centralized Global Error Middleware
app.use(errorHandler);

export default app;
