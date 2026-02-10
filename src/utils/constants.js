export const OPERATION_KEYS = {
  FIBONACCI: 'fibonacci',
  PRIME: 'prime',
  LCM: 'lcm',
  HCF: 'hcf',
  AI: 'AI'
};

export const ERROR_MESSAGES = {
  MISSING_OPERATION: 'Request must contain exactly one operation key (fibonacci, prime, lcm, hcf, or AI)',
  MULTIPLE_OPERATIONS: 'Request must contain only one operation key',
  INVALID_FIBONACCI: 'Fibonacci value must be a non-negative integer',
  FIBONACCI_TOO_LARGE: 'Fibonacci value must not exceed 100',
  INVALID_PRIME_ARRAY: 'Prime must be a non-empty array of integers',
  INVALID_LCM_ARRAY: 'LCM must be an array with at least 2 positive integers',
  INVALID_HCF_ARRAY: 'HCF must be an array with at least 2 positive integers',
  INVALID_AI_QUESTION: 'AI question must be a non-empty string',
  AI_QUESTION_TOO_LONG: 'AI question must not exceed 500 characters',
  ARRAY_TOO_LARGE: 'Array length must not exceed 1000 elements',
  INTERNAL_ERROR: 'An internal server error occurred',
  AI_SERVICE_ERROR: 'AI service is unavailable. Please try again later.',
  INVALID_JSON: 'Invalid JSON format in request body'
};

export const HTTP_STATUS = {
  OK: 200,
  BAD_REQUEST: 400,
  UNPROCESSABLE_ENTITY: 422,
  INTERNAL_SERVER_ERROR: 500
};
