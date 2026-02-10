import createApp from './src/app.js';
import config from './src/config/env.config.js';
import logger from './src/utils/logger.js';
import { initializeAI } from './src/services/ai.service.js';

/**
 * Start the server
 */
const startServer = () => {
  try {
    // Initialize AI service
    const aiInitialized = initializeAI();
    if (aiInitialized) {
      logger.info('AI service initialized successfully via LangChain (ChatGPT)');
    } else {
      logger.warn('AI service not initialized - OPENAI_API_KEY not configured');
    }

    // Create Express app
    const app = createApp();

    // Start listening
    const server = app.listen(config.port, () => {
      logger.info(`
╔════════════════════════════════════════════════════════════╗
║                   BFHL API Server Started                  ║
╠════════════════════════════════════════════════════════════╣
║  Port:        ${config.port.toString().padEnd(44)} ║
║  Environment: ${config.nodeEnv.padEnd(44)} ║
║  Email:       ${config.officialEmail.padEnd(44)} ║
║  AI Service:  ${(aiInitialized ? 'Enabled (ChatGPT)' : 'Disabled').padEnd(44)} ║
╠════════════════════════════════════════════════════════════╣
║  Endpoints:                                                ║
║    GET  /health                                            ║
║    POST /bfhl                                              ║
╚════════════════════════════════════════════════════════════╝
      `);
      console.log(`Server running at http://localhost:${config.port}`);
      console.log(`Health check: http://localhost:${config.port}/health`);
    });

    // Graceful shutdown
    const gracefulShutdown = (signal) => {
      logger.info(`${signal} received. Starting graceful shutdown...`);
      server.close(() => {
        logger.info('Server closed successfully');
        process.exit(0);
      });

      // Force shutdown after 10 seconds
      setTimeout(() => {
        logger.error('Forced shutdown after timeout');
        process.exit(1);
      }, 10000);
    };

    // Handle shutdown signals
    process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
    process.on('SIGINT', () => gracefulShutdown('SIGINT'));

    // Handle uncaught exceptions
    process.on('uncaughtException', (error) => {
      logger.error('Uncaught Exception:', error);
      gracefulShutdown('uncaughtException');
    });

    // Handle unhandled promise rejections
    process.on('unhandledRejection', (reason, promise) => {
      logger.error('Unhandled Rejection at:', promise, 'reason:', reason);
      gracefulShutdown('unhandledRejection');
    });

  } catch (error) {
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
};

// Start the server
startServer();
