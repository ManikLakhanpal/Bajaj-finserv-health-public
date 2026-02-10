import { successResponse } from '../utils/response.util.js';
import { HTTP_STATUS } from '../utils/constants.js';
import logger from '../utils/logger.js';

/**
 * Handle GET /health requests
 * Returns health status of the API
 */
const handleHealth = (req, res) => {
  try {
    logger.debug('Health check request received');
    
    // Return health response without data field
    const response = successResponse();
    delete response.data; // Remove data field for health endpoint
    
    return res.status(HTTP_STATUS.OK).json(response);
  } catch (error) {
    logger.error(`Error in handleHealth: ${error.message}`);
    
    // Even if there's an error, try to return a health response
    return res.status(HTTP_STATUS.OK).json({
      is_success: true,
      official_email: process.env.OFFICIAL_EMAIL || 'manik2142.be23@chitkara.edu.in'
    });
  }
};

export {
  handleHealth
};
