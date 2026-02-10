import express from 'express';
import config from './config/env.config.js';
import routes from './routes/index.js';
import { errorHandler, notFoundHandler } from './middlewares/error.middleware.js';
import { validateJSON } from './middlewares/validator.middleware.js';
import {
  helmetConfig,
  corsConfig,
  rateLimiter,
  requestLogger,
  securityHeaders
} from './middlewares/security.middleware.js';
import logger from './utils/logger.js';

/**
 * Initialize Express application
 */
const createApp = () => {
  const app = express();

  // Trust proxy - important for rate limiting and IP detection
  app.set('trust proxy', 1);

  // Security middleware
  app.use(helmetConfig);
  app.use(corsConfig);
  app.use(securityHeaders);
  app.use(rateLimiter);

  // Body parsing middleware
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));

  // JSON parsing error handler
  app.use(validateJSON);

  // Request logging
  app.use(requestLogger);

  // Mount routes
  app.use('/', routes);

  // 404 handler - must be after all routes
  app.use(notFoundHandler);

  // Global error handler - must be last
  app.use(errorHandler);

  logger.info('Express app initialized successfully');

  return app;
};

export default createApp;
