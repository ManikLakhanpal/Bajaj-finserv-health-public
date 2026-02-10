import express from 'express';
const router = express.Router();

// Import route modules
import bfhlRoutes from './bfhl.routes.js';
import healthRoutes from './health.routes.js';

/**
 * Route aggregator
 * Combines all route modules
 */

// Mount routes
router.use('/bfhl', bfhlRoutes);
router.use('/health', healthRoutes);

// Root endpoint
router.get('/', (req, res) => {
  res.json({
    message: 'Manik Lakhanpal Bajaj Finserv Health Assignment API Server',
    version: '1.0.0',
    endpoints: {
      health: 'GET /health',
      bfhl: 'POST /bfhl'
    }
  });
});

export default router;
