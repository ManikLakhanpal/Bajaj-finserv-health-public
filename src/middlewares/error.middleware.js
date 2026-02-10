import { errorResponse } from '../utils/response.util.js';
import { ERROR_MESSAGES, HTTP_STATUS } from '../utils/constants.js';
import logger from '../utils/logger.js';
import config from '../config/env.config.js';

/**
 * Global error handler middleware
 * Catches all unhandled errors and returns a consistent error response
 */
const errorHandler = (err, req, res, next) => {
  // Log the error
  logger.error('Unhandled error:', {
    message: err.message,
    stack: config.nodeEnv === 'development' ? err.stack : undefined,
    url: req.originalUrl,
    method: req.method,
    ip: req.ip
  });

  // Default error status and message
  let statusCode = err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR;
  let errorMessage = err.message || ERROR_MESSAGES.INTERNAL_ERROR;

  // Handle specific error types
  if (err.name === 'ValidationError') {
    statusCode = HTTP_STATUS.UNPROCESSABLE_ENTITY;
  } else if (err.name === 'SyntaxError' && err.status === 400) {
    statusCode = HTTP_STATUS.BAD_REQUEST;
    errorMessage = ERROR_MESSAGES.INVALID_JSON;
  } else if (err.name === 'UnauthorizedError') {
    statusCode = HTTP_STATUS.BAD_REQUEST;
  }

  // In production, don't expose internal error details
  if (config.nodeEnv === 'production' && statusCode === HTTP_STATUS.INTERNAL_SERVER_ERROR) {
    errorMessage = ERROR_MESSAGES.INTERNAL_ERROR;
  }

  // Send error response
  res.status(statusCode).json(errorResponse(errorMessage));
};

/**
 * Handle 404 - Route not found
 */
const notFoundHandler = (req, res, next) => {
  logger.warn(`Route not found: ${req.method} ${req.originalUrl}`);
  res.status(404).json(
    errorResponse(`Route ${req.method} ${req.originalUrl} not found`)
  );
};

/**
 * Async handler wrapper to catch errors in async route handlers
 */
const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

export {
  errorHandler,
  notFoundHandler,
  asyncHandler
};
