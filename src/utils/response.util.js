import config from '../config/env.config.js';

/**
 * Build a standardized success response
 */
export const successResponse = (data) => {
  return {
    is_success: true,
    official_email: config.officialEmail,
    data: data
  };
};

/**
 * Build a standardized error response
 */
export const errorResponse = (error) => {
  return {
    is_success: false,
    official_email: config.officialEmail,
    error: error
  };
};
