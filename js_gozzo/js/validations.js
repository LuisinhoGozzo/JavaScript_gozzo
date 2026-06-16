/**
 * Regular Expressions for Validations
 * Defines patterns for validating user input such as email, passwords, etc.
 * Following the style of the course: strict validation and modularity.
 */

// Acepta letras, espacios y tildes, empezando por mayúscula O minúscula
export const namePattern = /^[a-zA-ZÁÉÍÓÚÑáéíóúñ\s]{2,24}$/;

// Email: Standard email format validation.
export const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

// Permite cualquier carácter, de 3 a 20 de longitud
export const passPattern = /^.{3,20}$/;

/**
 * Validates a value against a provided regular expression.
 * @param {string} value - The input value to validate.
 * @param {RegExp} regex - The pattern to test against.
 * @returns {boolean} - Returns true if valid, false otherwise.
 */
export function validateInput(value, regex) {
  return regex.test(value);
}

// Helper functions for easy import in other modules
export const validateName = (name) => validateInput(name, namePattern);
export const validateEmail = (email) => validateInput(email, emailPattern);
export const validatePassword = (password) =>
  validateInput(password, passPattern);
