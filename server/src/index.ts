import dotenv from 'dotenv';
dotenv.config();

import { createApp } from './app.js';
import { prisma } from './utils/prisma.js';

const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 5000;
const app = createApp();

async function startServer() {
  try {
    // Test database connection
    await prisma.$connect();
    console.log('✅ Connected to Database successfully via Prisma ORM');

    const server = app.listen(PORT, () => {
      console.log(`🚀 TaskFlow Backend Server running in ${process.env.NODE_ENV || 'development'} mode on http://localhost:${PORT}`);
      console.log(`📡 Health check available at: http://localhost:${PORT}/api/health`);
    });

    // Graceful Shutdown
    const shutdown = async (signal: string) => {
      console.log(`\n🛑 Received ${signal}. Shutting down gracefully...`);
      server.close(async () => {
        await prisma.$disconnect();
        console.log('🔒 Prisma disconnected. Server closed.');
        process.exit(0);
      });

      // Force shutdown after 10s if graceful shutdown hangs
      setTimeout(() => {
        console.error('⚠️ Forcefully terminating server process.');
        process.exit(1);
      }, 10000);
    };

    process.on('SIGINT', () => shutdown('SIGINT'));
    process.on('SIGTERM', () => shutdown('SIGTERM'));
  } catch (error) {
    console.error('❌ Failed to start TaskFlow server:', error);
    process.exit(1);
  }
}

startServer();
