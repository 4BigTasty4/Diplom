import { NextResponse } from 'next/server';
import { HTTP_STATUS, ERROR_MESSAGES } from '../constants';
import { logger } from './logger';

export function createErrorResponse(message, status = HTTP_STATUS.INTERNAL_SERVER_ERROR, details = null) {
  const response = { error: message };
  if (details && process.env.NODE_ENV === 'development') {
    response.details = details;
  }
  return NextResponse.json(response, { status });
}

export function handleApiError(error, context = '') {
  logger.error(`${context}:`, error);
  
  if (error.message === ERROR_MESSAGES.NOT_ADMIN) {
    return createErrorResponse(ERROR_MESSAGES.UNAUTHORIZED, HTTP_STATUS.FORBIDDEN);
  }
  
  return createErrorResponse(
    ERROR_MESSAGES.FETCH_ERROR,
    HTTP_STATUS.INTERNAL_SERVER_ERROR,
    error.message
  );
}

