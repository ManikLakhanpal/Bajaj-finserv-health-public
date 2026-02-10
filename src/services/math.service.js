import logger from '../utils/logger.js';

/**
 * Calculate Fibonacci series up to n terms
 * @param {number} n - Number of terms in the Fibonacci series
 * @returns {number[]} Array of Fibonacci numbers
 */
const calculateFibonacci = (n) => {
  try {
    if (typeof n !== 'number' || n < 0 || !Number.isInteger(n)) {
      throw new Error('Fibonacci input must be a non-negative integer');
    }

    if (n === 0) return [0];
    if (n === 1) return [0, 1];

    const fibonacci = [0, 1];
    for (let i = 2; i < n; i++) {
      fibonacci.push(fibonacci[i - 1] + fibonacci[i - 2]);
    }

    logger.debug(`Fibonacci calculated for n=${n}: ${fibonacci.length} terms`);
    return fibonacci;
  } catch (error) {
    logger.error(`Error in calculateFibonacci: ${error.message}`);
    throw error;
  }
};

/**
 * Check if a number is prime
 * @param {number} num - Number to check
 * @returns {boolean} True if prime, false otherwise
 */
const isPrime = (num) => {
  if (num < 2) return false;
  if (num === 2) return true;
  if (num % 2 === 0) return false;

  const sqrt = Math.sqrt(num);
  for (let i = 3; i <= sqrt; i += 2) {
    if (num % i === 0) return false;
  }
  return true;
};

/**
 * Filter prime numbers from an array
 * @param {number[]} arr - Array of numbers
 * @returns {number[]} Array containing only prime numbers
 */
const filterPrimeNumbers = (arr) => {
  try {
    if (!Array.isArray(arr) || arr.length === 0) {
      throw new Error('Input must be a non-empty array');
    }

    // Validate all elements are integers
    for (const num of arr) {
      if (typeof num !== 'number' || !Number.isInteger(num)) {
        throw new Error('All array elements must be integers');
      }
    }

    const primes = arr.filter(num => isPrime(num));
    logger.debug(`Prime numbers filtered: ${primes.length} primes from ${arr.length} numbers`);
    return primes;
  } catch (error) {
    logger.error(`Error in filterPrimeNumbers: ${error.message}`);
    throw error;
  }
};

/**
 * Calculate GCD (Greatest Common Divisor) of two numbers using Euclidean algorithm
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} GCD of a and b
 */
const gcd = (a, b) => {
  a = Math.abs(a);
  b = Math.abs(b);
  
  while (b !== 0) {
    const temp = b;
    b = a % b;
    a = temp;
  }
  return a;
};

/**
 * Calculate LCM (Least Common Multiple) of two numbers
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} LCM of a and b
 */
const lcm = (a, b) => {
  if (a === 0 || b === 0) return 0;
  return Math.abs(a * b) / gcd(a, b);
};

/**
 * Calculate LCM of an array of numbers
 * @param {number[]} arr - Array of numbers
 * @returns {number} LCM of all numbers in the array
 */
const calculateLCM = (arr) => {
  try {
    if (!Array.isArray(arr) || arr.length < 2) {
      throw new Error('LCM requires an array with at least 2 numbers');
    }

    // Validate all elements are positive integers
    for (const num of arr) {
      if (typeof num !== 'number' || !Number.isInteger(num) || num <= 0) {
        throw new Error('All array elements must be positive integers');
      }
    }

    let result = arr[0];
    for (let i = 1; i < arr.length; i++) {
      result = lcm(result, arr[i]);
    }

    logger.debug(`LCM calculated for array [${arr.join(',')}]: ${result}`);
    return result;
  } catch (error) {
    logger.error(`Error in calculateLCM: ${error.message}`);
    throw error;
  }
};

/**
 * Calculate HCF/GCD of an array of numbers
 * @param {number[]} arr - Array of numbers
 * @returns {number} HCF of all numbers in the array
 */
const calculateHCF = (arr) => {
  try {
    if (!Array.isArray(arr) || arr.length < 2) {
      throw new Error('HCF requires an array with at least 2 numbers');
    }

    // Validate all elements are positive integers
    for (const num of arr) {
      if (typeof num !== 'number' || !Number.isInteger(num) || num <= 0) {
        throw new Error('All array elements must be positive integers');
      }
    }

    let result = arr[0];
    for (let i = 1; i < arr.length; i++) {
      result = gcd(result, arr[i]);
    }

    logger.debug(`HCF calculated for array [${arr.join(',')}]: ${result}`);
    return result;
  } catch (error) {
    logger.error(`Error in calculateHCF: ${error.message}`);
    throw error;
  }
};

export {
  calculateFibonacci,
  filterPrimeNumbers,
  calculateLCM,
  calculateHCF
};
