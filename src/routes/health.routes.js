import express from 'express';
const router = express.Router();
import { handleHealth } from '../controllers/health.controller.js';

/**
 * GET /health
 * Health check endpoint
 */
router.get('/', handleHealth);

export default router;
