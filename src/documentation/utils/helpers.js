// Helper utilities for the API Documentation System

import { SUPPORTED_EXTENSIONS, REACT_PATTERNS, ERROR_TYPES } from './constants.js'

/**
 * Check if a file should be analyzed based on its extension
 * @param {string} filePath - Path to the file
 * @returns {boolean} - Whether the file should be analyzed
 */
export function shouldAnalyzeFile(filePath) {
  const extension = getFileExtension(filePath)
  return SUPPORTED_EXTENSIONS.includes(extension)
}

/**
 * Get file extension from file path
 * @param {string} filePath - Path to the file
 * @returns {string} - File extension including the dot
 */
export function getFileExtension(filePath) {
  return filePath.substring(filePath.lastIndexOf('.'))
}

/**
 * Extract component name from file path
 * @param {string} filePath - Path to the component file
 * @returns {string} - Component name
 */
export function getComponentNameFromPath(filePath) {
  const fileName = filePath.split('/').pop().split('\\').pop()
  return fileName.replace(/\.(js|jsx|ts|tsx)$/, '')
}

/**
 * Generate unique ID for documentation elements
 * @param {string} type - Type of element (component, function, etc.)
 * @param {string} name - Name of the element
 * @param {string} filePath - File path
 * @returns {string} - Unique ID
 */
export function generateId(type, name, filePath) {
  const pathHash = hashString(filePath)
  return `${type}_${name}_${pathHash}`.replace(/[^a-zA-Z0-9_]/g, '_')
}

/**
 * Simple string hash function
 * @param {string} str - String to hash
 * @returns {string} - Hash value
 */
export function hashString(str) {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash // Convert to 32-bit integer
  }
  return Math.abs(hash).toString(36)
}

/**
 * Check if a string matches React component pattern
 * @param {string} str - String to check
 * @returns {boolean} - Whether it's a React component
 */
export function isReactComponent(str) {
  return REACT_PATTERNS.COMPONENT_DECLARATION.test(str) && /^[A-Z]/.test(str)
}

/**
 * Extract hook names from code
 * @param {string} code - Code to analyze
 * @returns {string[]} - Array of hook names
 */
export function extractHooks(code) {
  const matches = code.match(REACT_PATTERNS.HOOK_USAGE)
  return matches ? [...new Set(matches)] : []
}

/**
 * Debounce function for performance optimization
 * @param {Function} func - Function to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {Function} - Debounced function
 */
export function debounce(func, delay) {
  let timeoutId
  return function (...args) {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => func.apply(this, args), delay)
  }
}

/**
 * Throttle function for performance optimization
 * @param {Function} func - Function to throttle
 * @param {number} limit - Time limit in milliseconds
 * @returns {Function} - Throttled function
 */
export function throttle(func, limit) {
  let inThrottle
  return function (...args) {
    if (!inThrottle) {
      func.apply(this, args)
      inThrottle = true
      setTimeout(() => inThrottle = false, limit)
    }
  }
}

/**
 * Deep clone an object
 * @param {Object} obj - Object to clone
 * @returns {Object} - Cloned object
 */
export function deepClone(obj) {
  if (obj === null || typeof obj !== 'object') return obj
  if (obj instanceof Date) return new Date(obj.getTime())
  if (obj instanceof Array) return obj.map(item => deepClone(item))
  if (typeof obj === 'object') {
    const clonedObj = {}
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        clonedObj[key] = deepClone(obj[key])
      }
    }
    return clonedObj
  }
}

/**
 * Format file size in human readable format
 * @param {number} bytes - Size in bytes
 * @returns {string} - Formatted size
 */
export function formatFileSize(bytes) {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

/**
 * Format duration in human readable format
 * @param {number} milliseconds - Duration in milliseconds
 * @returns {string} - Formatted duration
 */
export function formatDuration(milliseconds) {
  if (milliseconds < 1000) return `${milliseconds}ms`
  if (milliseconds < 60000) return `${(milliseconds / 1000).toFixed(1)}s`
  return `${Math.floor(milliseconds / 60000)}m ${Math.floor((milliseconds % 60000) / 1000)}s`
}

/**
 * Create error object with consistent structure
 * @param {string} type - Error type from ERROR_TYPES
 * @param {string} message - Error message
 * @param {Object} details - Additional error details
 * @returns {Object} - Structured error object
 */
export function createError(type, message, details = {}) {
  return {
    type,
    message,
    details,
    timestamp: new Date().toISOString()
  }
}

/**
 * Validate configuration object
 * @param {Object} config - Configuration to validate
 * @param {Object} schema - Validation schema
 * @returns {Object} - Validation result with isValid and errors
 */
export function validateConfig(config, schema) {
  const errors = []
  
  function validateObject(obj, schemaObj, path = '') {
    for (const key in schemaObj) {
      const fullPath = path ? `${path}.${key}` : key
      const schemaValue = schemaObj[key]
      const objValue = obj[key]
      
      if (schemaValue.required && (objValue === undefined || objValue === null)) {
        errors.push(`Missing required property: ${fullPath}`)
        continue
      }
      
      if (objValue !== undefined && schemaValue.type) {
        const actualType = Array.isArray(objValue) ? 'array' : typeof objValue
        if (actualType !== schemaValue.type) {
          errors.push(`Invalid type for ${fullPath}: expected ${schemaValue.type}, got ${actualType}`)
        }
      }
      
      if (schemaValue.properties && typeof objValue === 'object' && !Array.isArray(objValue)) {
        validateObject(objValue, schemaValue.properties, fullPath)
      }
    }
  }
  
  validateObject(config, schema)
  
  return {
    isValid: errors.length === 0,
    errors
  }
}

/**
 * Sanitize string for use as HTML ID or class name
 * @param {string} str - String to sanitize
 * @returns {string} - Sanitized string
 */
export function sanitizeForHTML(str) {
  return str.replace(/[^a-zA-Z0-9_-]/g, '_').replace(/^[0-9]/, '_$&')
}