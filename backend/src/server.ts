import app from './app';
import { connectDatabase } from './config/db';

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // 1. Establish database connection
    await connectDatabase();

    // 2. Boot HTTP server
    app.listen(PORT, () => {
      console.log(`=================================`);
      console.log(`Smart Leads Backend Server Booted`);
      console.log(`Port: ${PORT}`);
      console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
      console.log(`Health Check: http://localhost:${PORT}/health`);
      console.log(`=================================`);
    });
  } catch (error) {
    console.error('Fatal error during server startup sequence:', error);
    process.exit(1);
  }
};

startServer();
