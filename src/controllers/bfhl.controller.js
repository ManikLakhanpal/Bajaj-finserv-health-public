import * as mathService from '../services/math.service.js';
import * as aiService from '../services/ai.service.js';
import { successResponse, errorResponse } from '../utils/response.util.js';
import { OPERATION_KEYS, ERROR_MESSAGES, HTTP_STATUS } from '../utils/constants.js';
import logger from '../utils/logger.js';

/**
 * Handle POST /bfhl requests
 * Processes mathematical operations and AI questions
 */
const handleBFHL = async (req, res) => {
  try {
    const body = req.body;

    // Check if request body is empty
    if (!body || Object.keys(body).length === 0) {
      logger.warn('Empty request body received');
      return res.status(HTTP_STATUS.BAD_REQUEST).json(
        errorResponse(ERROR_MESSAGES.MISSING_OPERATION)
      );
    }

    // Get all operation keys present in the request
    const operationKeys = Object.values(OPERATION_KEYS).filter(key => key in body);

    // Ensure exactly one operation key is present
    if (operationKeys.length === 0) {
      logger.warn('No valid operation key found in request');
      return res.status(HTTP_STATUS.BAD_REQUEST).json(
        errorResponse(ERROR_MESSAGES.MISSING_OPERATION)
      );
    }

    if (operationKeys.length > 1) {
      logger.warn(`Multiple operation keys found: ${operationKeys.join(', ')}`);
      return res.status(HTTP_STATUS.BAD_REQUEST).json(
        errorResponse(ERROR_MESSAGES.MULTIPLE_OPERATIONS)
      );
    }

    const operation = operationKeys[0];
    const value = body[operation];

    logger.info(`Processing ${operation} operation`);

    let result;

    // Process based on operation type
    switch (operation) {
      case OPERATION_KEYS.FIBONACCI:
        result = mathService.calculateFibonacci(value);
        break;

      case OPERATION_KEYS.PRIME:
        result = mathService.filterPrimeNumbers(value);
        break;

      case OPERATION_KEYS.LCM:
        result = mathService.calculateLCM(value);
        break;

      case OPERATION_KEYS.HCF:
        result = mathService.calculateHCF(value);
        break;

      case OPERATION_KEYS.AI:
        result = await aiService.askQuestion(value);
        break;

      default:
        logger.error(`Unknown operation: ${operation}`);
        return res.status(HTTP_STATUS.BAD_REQUEST).json(
          errorResponse(ERROR_MESSAGES.MISSING_OPERATION)
        );
    }

    logger.info(`${operation} operation completed successfully`);
    return res.status(HTTP_STATUS.OK).json(successResponse(result));

  } catch (error) {
    logger.error(`Error in handleBFHL: ${error.message}`, { stack: error.stack });

    // Determine appropriate status code and error message
    let statusCode = HTTP_STATUS.UNPROCESSABLE_ENTITY;
    let errorMessage = error.message;

    // Check for specific error types
    if (error.message.includes('AI service')) {
      statusCode = HTTP_STATUS.INTERNAL_SERVER_ERROR;
      errorMessage = ERROR_MESSAGES.AI_SERVICE_ERROR;
    } else if (error.message.includes('not configured')) {
      statusCode = HTTP_STATUS.INTERNAL_SERVER_ERROR;
      errorMessage = ERROR_MESSAGES.AI_SERVICE_ERROR;
    }

    return res.status(statusCode).json(errorResponse(errorMessage));
  }
};

export {
  handleBFHL
};
