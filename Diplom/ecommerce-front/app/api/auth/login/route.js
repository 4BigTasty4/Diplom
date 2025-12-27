import { NextResponse } from 'next/server';
import { mongooseConnect } from '../../../../lib/mongoose';
import { User } from '../../../../models/User';
import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';
import { HTTP_STATUS, ERROR_MESSAGES, SUCCESS_MESSAGES, COOKIE } from '../../../../lib/constants';
import { validateEmail, validatePassword } from '../../../../lib/utils/validation';
import { handleApiError } from '../../../../lib/utils/errors';
import { logger } from '../../../../lib/utils/logger';

export async function POST(request) {
  try {
    const { email, password } = await request.json();

    const emailError = validateEmail(email);
    if (emailError) return emailError;
    
    const passwordError = validatePassword(password);
    if (passwordError) return passwordError;

    await mongooseConnect();

    const user = await User.findOne({ email });
    if (!user) {
      return NextResponse.json(
        { error: ERROR_MESSAGES.INVALID_CREDENTIALS },
        { status: HTTP_STATUS.UNAUTHORIZED }
      );
    }

    if (!user.password) {
      return NextResponse.json(
        { error: ERROR_MESSAGES.OAUTH_REQUIRED },
        { status: HTTP_STATUS.UNAUTHORIZED }
      );
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return NextResponse.json(
        { error: ERROR_MESSAGES.INVALID_CREDENTIALS },
        { status: HTTP_STATUS.UNAUTHORIZED }
      );
    }

    if (!user.emailVerified) {
      return NextResponse.json(
        { error: ERROR_MESSAGES.EMAIL_NOT_VERIFIED },
        { status: HTTP_STATUS.FORBIDDEN }
      );
    }

    const cookieStore = await cookies();
    cookieStore.set(COOKIE.USER_ID, user._id.toString(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * COOKIE.MAX_AGE_DAYS,
    });

    return NextResponse.json(
      { 
        message: SUCCESS_MESSAGES.LOGIN_SUCCESS,
        user: {
          id: user._id.toString(),
          email: user.email,
        }
      },
      { status: HTTP_STATUS.OK }
    );
  } catch (error) {
    return handleApiError(error, 'Login');
  }
}

