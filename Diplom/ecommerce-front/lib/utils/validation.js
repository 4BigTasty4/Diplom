import { HTTP_STATUS, ERROR_MESSAGES, VALIDATION } from '../constants';
import { createErrorResponse } from './errors';

export function validateEmail(email) {
  if (!email) {
    return createErrorResponse(ERROR_MESSAGES.EMAIL_REQUIRED, HTTP_STATUS.BAD_REQUEST);
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return createErrorResponse('Invalid email format', HTTP_STATUS.BAD_REQUEST);
  }
  
  return null;
}

export function validatePassword(password) {
  if (!password) {
    return createErrorResponse(ERROR_MESSAGES.EMAIL_REQUIRED, HTTP_STATUS.BAD_REQUEST);
  }
  
  if (password.length < VALIDATION.MIN_PASSWORD_LENGTH) {
    return createErrorResponse(ERROR_MESSAGES.PASSWORD_TOO_SHORT, HTTP_STATUS.BAD_REQUEST);
  }
  
  return null;
}

export function validateRegistrationData(email, password) {
  const emailError = validateEmail(email);
  if (emailError) return emailError;
  
  const passwordError = validatePassword(password);
  if (passwordError) return passwordError;
  
  return null;
}

