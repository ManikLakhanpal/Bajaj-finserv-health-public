import { body, validationResult } from 'express-validator';
import { errorResponse } from '../utils/response.util.js';
import { ERROR_MESSAGES, HTTP_STATUS, OPERATION_KEYS } from '../utils/constants.js';
import config from '../config/env.config.js';
import logger from '../utils/logger.js';

/**
 * Validation rules for BFHL endpoint
 */
const bfhlValidationRules = () => {
  return [
    // Custom validator to check exactly one operation key exists
    body().custom((value, { req }) => {
      const operationKeys = Object.values(OPERATION_KEYS).filter(key => key in req.body);
      
      if (operationKeys.length === 0) {
        throw new Error(ERROR_MESSAGES.MISSING_OPERATION);
      }
      
      if (operationKeys.length > 1) {
        throw new Error(ERROR_MESSAGES.MULTIPLE_OPERATIONS);
      }
      
      return true;
    }),

    // Fibonacci validation
    body('fibonacci')
      .optional()
      .isInt({ min: 0 }).withMessage(ERROR_MESSAGES.INVALID_FIBONACCI)
      .custom((value) => {
        if (value > config.limits.maxFibonacci) {
          throw new Error(ERROR_MESSAGES.FIBONACCI_TOO_LARGE);
        }
        return true;
      }),

    // Prime validation
    body('prime')
      .optional()
      .isArray({ min: 1 }).withMessage(ERROR_MESSAGES.INVALID_PRIME_ARRAY)
      .custom((value) => {
        if (value.length > config.limits.maxArrayLength) {
          throw new Error(ERROR_MESSAGES.ARRAY_TOO_LARGE);
        }
        
        // Check all elements are integers
        for (const num of value) {
          if (typeof num !== 'number' || !Number.isInteger(num)) {
            throw new Error(ERROR_MESSAGES.INVALID_PRIME_ARRAY);
          }
        }
        return true;
      }),

    // LCM validation
    body('lcm')
      .optional()
      .isArray({ min: 2 }).withMessage(ERROR_MESSAGES.INVALID_LCM_ARRAY)
      .custom((value) => {
        if (value.length > config.limits.maxArrayLength) {
          throw new Error(ERROR_MESSAGES.ARRAY_TOO_LARGE);
        }
        
        // Check all elements are positive integers
        for (const num of value) {
          if (typeof num !== 'number' || !Number.isInteger(num) || num <= 0) {
            throw new Error(ERROR_MESSAGES.INVALID_LCM_ARRAY);
          }
        }
        return true;
      }),

    // HCF validation
    body('hcf')
      .optional()
      .isArray({ min: 2 }).withMessage(ERROR_MESSAGES.INVALID_HCF_ARRAY)
      .custom((value) => {
        if (value.length > config.limits.maxArrayLength) {
          throw new Error(ERROR_MESSAGES.ARRAY_TOO_LARGE);
        }
        
        // Check all elements are positive integers
        for (const num of value) {
          if (typeof num !== 'number' || !Number.isInteger(num) || num <= 0) {
            throw new Error(ERROR_MESSAGES.INVALID_HCF_ARRAY);
          }
        }
        return true;
      }),

    // AI validation
    body('AI')
      .optional()
      .isString().withMessage(ERROR_MESSAGES.INVALID_AI_QUESTION)
      .notEmpty().withMessage(ERROR_MESSAGES.INVALID_AI_QUESTION)
      .trim()
      .custom((value) => {
        if (value.length > config.limits.maxAIQuestionLength) {
          throw new Error(ERROR_MESSAGES.AI_QUESTION_TOO_LONG);
        }
        return true;
      })
  ];
};

/**
 * Middleware to handle validation errors
 */
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    const firstError = errors.array()[0];
    logger.warn(`Validation error: ${firstError.msg}`, { 
      field: firstError.param,
      value: firstError.value 
    });
    
    return res.status(HTTP_STATUS.UNPROCESSABLE_ENTITY).json(
      errorResponse(firstError.msg)
    );
  }
  
  next();
};

/**
 * Middleware to validate JSON parsing errors
 */
const validateJSON = (err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    logger.warn('Invalid JSON received');
    return res.status(HTTP_STATUS.BAD_REQUEST).json(
      errorResponse(ERROR_MESSAGES.INVALID_JSON)
    );
  }
  next(err);
};

export {
  bfhlValidationRules,
  handleValidationErrors,
  validateJSON
};
