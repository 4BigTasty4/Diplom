import { NextResponse } from 'next/server';
import { mongooseConnect } from '../../../../lib/mongoose';
import { User } from '../../../../models/User';
import { HTTP_STATUS, ERROR_MESSAGES, SUCCESS_MESSAGES } from '../../../../lib/constants';
import { createErrorResponse, handleApiError } from '../../../../lib/utils/errors';
import { logger } from '../../../../lib/utils/logger';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const token = searchParams.get('token');

    logger.log('Verification attempt:', {
      token: token ? `${token.substring(0, 10)}...` : 'missing',
      tokenLength: token?.length
    });

    if (!token) {
      return createErrorResponse(ERROR_MESSAGES.TOKEN_MISSING, HTTP_STATUS.BAD_REQUEST);
    }

    await mongooseConnect();

    let user = await User.findOne({ verificationToken: token });

    if (!user) {
      const usersWithTokens = await User.find({ verificationToken: { $exists: true, $ne: null } }).limit(5);
      logger.error('User not found with token:', {
        tokenLength: token.length,
        tokenPreview: token.substring(0, 20),
        usersWithTokensCount: usersWithTokens.length,
        sampleTokens: usersWithTokens.map(u => ({
          email: u.email,
          tokenLength: u.verificationToken?.length,
          tokenPreview: u.verificationToken?.substring(0, 20)
        }))
      });
      return createErrorResponse(ERROR_MESSAGES.TOKEN_INVALID, HTTP_STATUS.BAD_REQUEST);
    }

    if (user.verificationTokenExpiry && user.verificationTokenExpiry < new Date()) {
      logger.error('Token expired for user:', user.email, 'Expiry:', user.verificationTokenExpiry);
      return createErrorResponse(ERROR_MESSAGES.TOKEN_EXPIRED, HTTP_STATUS.BAD_REQUEST);
    }

    logger.log('Token found! Verifying user:', {
      email: user.email,
      tokenLength: user.verificationToken?.length,
      expiry: user.verificationTokenExpiry
    });

    user.emailVerified = true;
    user.verificationToken = null;
    user.verificationTokenExpiry = null;
    await user.save();
    
    logger.log('Email verified successfully for:', user.email);

    return NextResponse.json(
      { message: SUCCESS_MESSAGES.EMAIL_VERIFIED },
      { status: HTTP_STATUS.OK }
    );
  } catch (error) {
    return handleApiError(error, 'Email verification');
  }
}

