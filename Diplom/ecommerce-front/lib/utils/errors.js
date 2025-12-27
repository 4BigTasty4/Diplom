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
  
  if (error.code === 11000) {
    return createErrorResponse(ERROR_MESSAGES.USER_EXISTS, HTTP_STATUS.BAD_REQUEST);
  }
  
  if (error.message) {
    const status = error.code === 11000 ? HTTP_STATUS.BAD_REQUEST : HTTP_STATUS.INTERNAL_SERVER_ERROR;
    return createErrorResponse(error.message, status, error.message);
  }
  
  return createErrorResponse('An unexpected error occurred', HTTP_STATUS.INTERNAL_SERVER_ERROR);
}

