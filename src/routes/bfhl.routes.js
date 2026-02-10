import express from 'express';
const router = express.Router();
import { handleBFHL } from '../controllers/bfhl.controller.js';
import { bfhlValidationRules, handleValidationErrors } from '../middlewares/validator.middleware.js';
import { asyncHandler } from '../middlewares/error.middleware.js';

/**
 * POST /bfhl
 * Process mathematical operations and AI questions
 */
router.post(
  '/',
  bfhlValidationRules(),
  handleValidationErrors,
  asyncHandler(handleBFHL)
);

export default router;
